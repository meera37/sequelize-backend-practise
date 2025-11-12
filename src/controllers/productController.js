import Product from '../models/Product.js';
import { Op, fn, col } from 'sequelize';


export const listProducts = async (req, res) => {
try {
const products = await Product.findAll();
res.json(products);
} catch (err) {
res.status(500).json({ message: err.message });
}
};


export const getProduct = async (req, res) => {
try {
const prod = await Product.findByPk(req.params.id);
if (!prod) return res.status(404).json({ message: 'Not found' });
res.json(prod);
} catch (err) {
res.status(500).json({ message: err.message });
}
};


export const createProduct = async (req, res) => {
try {
const data = req.body;
const prod = await Product.create(data);
res.status(201).json(prod);
} catch (err) {
res.status(500).json({ message: err.message });
}
};


export const updateProduct = async (req, res) => {
try {
await Product.update(req.body, { where: { id: req.params.id } });
res.json({ message: 'Updated' });
} catch (err) {
res.status(500).json({ message: err.message });
}
};


export const deleteProduct = async (req, res) => {
try {
await Product.destroy({ where: { id: req.params.id } });
res.json({ message: 'Deleted' });
} catch (err) {
res.status(500).json({ message: err.message });
}
};