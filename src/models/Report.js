import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';


const Report = sequelize.define('Report', {
id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
title: { type: DataTypes.STRING, allowNull: false },
description: { type: DataTypes.TEXT },
});


export default Report;