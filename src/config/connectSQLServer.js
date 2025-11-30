const { Sequelize } = require('sequelize');

const mssqlDB = new Sequelize('HUMAN_2025', 'sa', '123456', {
    host: 'localhost',
    dialect: 'mssql',
    dialectOptions: {
        options: { encrypt: false, trustServerCertificate: true }
    },
    logging: false,
});

const connectSQLServer = async () => {
    try {
        await mssqlDB.authenticate();
        console.log('Kết nối SQL Server thành công.');
    } catch (error) {
        console.error('Kết nối SQL Server thất bại:', error);
    }
}

module.exports = { connectSQLServer,mssqlDB };