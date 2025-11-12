// import { Sequelize } from "sequelize";
// import sqlite3 from "sqlite3"; // make sure installed

// const sequelize = new Sequelize({
//   dialect: "sqlite",
//   storage: "./database.sqlite",
//   dialectModule: sqlite3,
//   logging: false,
// });

// export default sequelize;

// src/config/db.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,     // database name
  process.env.DB_USER,     // username
  process.env.DB_PASSWORD, // password
  {
    host: process.env.DB_HOST,  // localhost
    dialect: "mysql",           // use mysql
    logging: false,
  }
);

export default sequelize;



// import { Sequelize } from 'sequelize';
// import dotenv from 'dotenv';


// dotenv.config();


// const useSqlite = (process.env.USE_SQLITE || 'false').toLowerCase() === 'true';


// let sequelize;
// if (useSqlite) {
// sequelize = new Sequelize({
// dialect: 'sqlite',
// storage: process.env.SQLITE_STORAGE || './database.sqlite',
// logging: false,
// });
// } else {
// sequelize = new Sequelize(
// process.env.DB_NAME,
// process.env.DB_USER,
// process.env.DB_PASSWORD,
// {
// host: process.env.DB_HOST || 'localhost',
// dialect: 'mysql',
// logging: false,
// }
// );
// }


// export default sequelize;