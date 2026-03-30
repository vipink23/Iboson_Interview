const { User } = require("../../Model/User/User.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const CreateUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      const error = new Error("Email is required");
      error.statusCode = 404;
      throw error;
    }
    if (!password) {
      const error = new Error("Password is required");
      error.statusCode = 404;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const resp = await User.create({
      ...req.body,
      password: hashedPassword,
    });
    res.status(200).json({ status: true, msg: "User Added Successfully" });
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    console.log(email, "email");

    const user = await User.findOne({ where: { email } });


    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      const error = new Error("Invalid password");
      error.statusCode = 401;
      throw error;
    }
    const token = jwt.sign(
      { Id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );
    res.json({ token });
  } catch (error) {
    next(error);
  }
};

module.exports = { CreateUser, loginUser };
