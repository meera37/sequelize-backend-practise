import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import sequelize from './src/config/db.js';
import initModels from './src/models/initModels.js';
import apiRoutes from './src/routes/index.js';

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api', apiRoutes);


const PORT = process.env.PORT || 5000;


async function start() {
try {
// initialize models (associations)
initModels();


// sync DB
await sequelize.authenticate();
console.log('DB connection OK');
await sequelize.sync({ alter: true }); // use { force: true } only to drop & recreate
console.log('Models synced');


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
} catch (err) {
console.error('Unable to start server:', err);
}
}


start();