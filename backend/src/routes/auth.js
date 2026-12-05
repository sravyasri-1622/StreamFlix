
const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Profile = require("../models/Profile");
const { protect } = require("../middleware/auth");

function issue(res, user) {
  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("sf_token", token, {
    httpOnly: true,
    sameSite: "none",
    secure: true,
    maxAge: 7 * 86400000,
    path: "/"
  });
}

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({
        message: "Name, email and password are required."
      });

    if (password.length < 8)
      return res.status(400).json({
        message: "Password must be at least 8 characters."
      });

    if (await User.findOne({
      email: email.toLowerCase().trim()
    }))
      return res.status(409).json({
        message: "Email is already registered."
      });

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12)
    });

    const profile = await Profile.create({
      user: user._id,
      name
    });

    user.profiles = [profile._id];
    await user.save();

    issue(res, user);

    res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (e) {
    next(e);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const user = await User.findOne({
      email: (req.body.email || "").toLowerCase().trim()
    });

    if (
      !user ||
      !await bcrypt.compare(req.body.password || "", user.password)
    )
      return res.status(401).json({
        message: "Invalid email or password."
      });

    issue(res, user);

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (e) {
    next(e);
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie("sf_token", {
    httpOnly: true,
    sameSite: "none",
    secure: true,
    path: "/"
  });

  res.json({ message: "Signed out." });
});

router.get("/me", protect, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

module.exports = router;
