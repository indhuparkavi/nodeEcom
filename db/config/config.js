require('dotenv').config({ path: '.env.local' });
require('dotenv').config();

const databaseConfig = {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    dialect: process.env.DB_DRIVER || 'postgres',
    port: Number(process.env.DB_PORT || 5432),
};

module.exports = {
    local: databaseConfig,
    development: databaseConfig,
    test: databaseConfig,
    production: databaseConfig,
};
