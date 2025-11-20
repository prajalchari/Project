const User = require("../models/users-model");
const {
  userRegisterValidationSchema,
  userLoginValidationSchema,
} = require("../validations//user-validations");
const userCtlr = {};
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

require("dotenv").config();

userCtlr.register = async (req, res) => {
  const body = req.body;
  const { error, value } = userRegisterValidationSchema.validate(body, {
    abortEarly: false,
  });
  if (error) {
    return res.status(400).json({ error: error.details });
  }
  try {
    const userByEmail = await User.findOne({ email: value.email });
    if (userByEmail) {
      return res.status(400).json({ error: "this Email already exists" });
    }
    const userByUsername = await User.findOne({ username: value.username });
    if (userByUsername) {
      return res.status(400).json({ error: "This Username already exists" });
    }

    const user = new User(value);
    const salt = await bcryptjs.genSalt();
    const hash = await bcryptjs.hash(user.password, salt);
    user.password = hash;
    const userCount = await User.countDocuments();
    if (userCount == 0) {
      user.role = "admin";
    }
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong!" });
  }
};

userCtlr.login = async (req, res) => {
  const body = req.body;
  const { error, value } = userLoginValidationSchema.validate(body, {
    abortEarly: false,
  });
  if (error) {
    return res.status(400).json({ error: error.details });
  }

  try {
    if (!value.username && !value.email) {
      return res.status(400).json({ error: "Email or Username required" });
    }

    let user = null;

    if (value.username) {
      const userByUsername = await User.findOne({ username: value.username });
      if (!userByUsername) {
        return res.status(401).json({ error: "This username is not valid" });
      }
      user = userByUsername;
    } else if (value.email) {
      const userByEmail = await User.findOne({ email: value.email });
      if (!userByEmail) {
        return res.status(401).json({ error: "this email is not valid" });
      }
      user = userByEmail;
    }

    const passwordMatch = await bcryptjs.compare(value.password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid Password" });
    }
    user.loginCount++;

    await user.save();
    const tokenData = { userId: user._id, userRole: user.role };
    const token = jwt.sign(tokenData, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(200).json({ token: token });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something Went Wrong!!!" });
  }
};

userCtlr.list = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong!" });
  }
};

userCtlr.remove = async (req, res) => {
  const id = req.params.id;
  try {
    const user = await User.findByIdAndDelete(id);
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong!" });
  }
};
userCtlr.update = async (req, res) => {
  const body = req.body;
  try {
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong!" });
  }
};

module.exports = userCtlr;
