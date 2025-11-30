const { Sequelize } = require('sequelize');
const mysqlDB = new Sequelize('payroll', 'root', "", {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

const connect = async () => {
    try {
        await mysqlDB.authenticate();
        console.log('Kết nối database MySQL thành công.');
    } catch (error) {
        console.error('Kết nối database MySQL không thành công vì: ', error);
    }
}

module.exports = { connect,mysqlDB };