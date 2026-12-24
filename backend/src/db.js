import 'dotenv/config';
import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(process.env.DB_NAME || 'store_rating', process.env.DB_USER || 'root', process.env.DB_PASSWORD || '', {
  host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), dialect: 'mysql',
  dialectOptions: process.env.DB_PROVIDER === 'tidb'
    ? { ssl: { rejectUnauthorized: true, verifyIdentity: true } }
    : {},
  logging: false, define: { underscored: true, freezeTableName: true },
  pool: { max: 10, min: 0, acquire: 30000, idle: 10000 }
});
