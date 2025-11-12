import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/User.js';


dotenv.config();


export const register = async (req, res) => {
try {
const { name, email, password, role } = req.body;
if (!email || !password || !name) return res.status(400).json({ message: 'Missing fields' });


const existing = await User.findOne({ where: { email } });
if (existing) return res.status(400).json({ message: 'Email already in use' });


const hash = await bcrypt.hash(password, 10);
const user = await User.create({ name, email, password: hash, role });
res.status(201).json({ id: user.id, email: user.email });
} catch (err) {
res.status(500).json({ message: err.message });
}
};


export const login = async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ where: { email } });
if (!user) return res.status(401).json({ message: 'Invalid credentials' });


const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
console.log('JWT secret:', process.env.JWT_SECRET);


const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
} catch (err) {
res.status(500).json({ message: err.message });
}
};