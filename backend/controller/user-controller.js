import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

import Token from '../models/token.js';
import User from '../models/user.js';

dotenv.config();

export const signupUser = async (request, response) => {
  try {
    const { name,email, password } = request.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return response.status(400).json({ success: false, msg: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    return response.status(200).json({ success: true, msg: 'Signup successful' });
  } catch (error) {
    console.error(error);  // log full error
    return response.status(500).json({ success: false, msg: 'Error while signing up user', error });
  }
};

// Add this at the top
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.status(400).json({ message: "Email and password required." });

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

  const accessToken = jwt.sign({ email: user.email }, 'ACCESS_SECRET', { expiresIn: '15m' });
  const refreshToken = jwt.sign({ email: user.email }, 'REFRESH_SECRET', { expiresIn: '7d' });

  return res.status(200).json({
    name: user.name,
    email: user.email,
    accessToken,
    refreshToken
  });
};



export const logoutUser = async (request, response) => {
  const { token } = request.body;
  await Token.deleteOne({ token });

  response.status(204).json({ success: true, msg: 'Logout successful' });
};
