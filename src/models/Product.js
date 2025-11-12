import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';


const Product = sequelize.define('Product', {
id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
name: { type: DataTypes.STRING, allowNull: false },
category: { type: DataTypes.STRING },
price: { type: DataTypes.FLOAT, defaultValue: 0 },
stock: { type: DataTypes.INTEGER, defaultValue: 0 },
});


export default Product;