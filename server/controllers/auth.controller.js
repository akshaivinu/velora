import User from "../models/user.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";
import { hashPassword } from "../utils/hashPassword.js";

import jwt from "jsonwebtoken";

import bcrypt from "bcrypt";

export const register = async (req, res) => {
  try {
    const { name, email, password, role = "user" } = req.body;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email address",
      });
    }

    const userCheck = await User.findOne({ email });

    const passwordEncrypted = await hashPassword(password);

    if (userCheck) {
      return res.status(400).json({
        message: "User already exits",
      });
    }

    const user = await User.create({
      name,
      email,
      password: passwordEncrypted,
      role,
    });

    return res.status(201).json({
      message: "User registered succcessfully",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email address",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const verifyUserPass = await bcrypt.compare(password, user.password);

    if (!verifyUserPass) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const accessToken = await generateAccessToken(user._id);
    const refreshToken = await generateRefreshToken(user._id);

    user.refreshToken = refreshToken;
    await user.save();

    res.set("Authorization", `Bearer ${accessToken}`);
    res.set("Access-Control-Expose-Headers", "Authorization");

    res.cookie("refreshToken", refreshToken, {
      secure: true,
      sameSite: "lax",
      httpOnly: false,
      maxAge: 1000 * 60 * 60 * 30,
      path: "/api/auth/refresh",
    });

    return res.status(200).json({
      message: "login successfull",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const refresh = async (req, res) => {
  try {
    const token = req.cookies("refreshToken");

    const decoded = await jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

    if (!decoded) {
      return res.status(400).json({
        message: "unauthorized - invalid token",
      });
    }

    const user = await User.findById(decoded.id);

    const accessToken = await generateAccessToken(user._id);
    const refreshToken = await generateRefreshToken(user._id);

    user.refreshToken = refreshToken;
    await user.save();

    res.set("Authorization", `Bearer ${accessToken}`);
    res.set("Access-Control-Expose-Headers", "Authorization");

    res.cookie("refreshToken", refreshToken, {
      secure: true,
      sameSite: "lax",
      httpOnly: false,
      maxAge: 1000 * 60 * 60 * 30,
      path: "/api/auth/refresh",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};
