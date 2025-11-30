const { Sequelize } = require("sequelize");
const { mysqlDB } = require("../config/connectMySQL");
const { mssqlDB } = require("../config/connectSQLServer");
const EmployeeMYSQL = require("../models/mysql/employees")(mysqlDB, Sequelize.DataTypes);
const EmployeeMSSQL = require("../models/mssql/Employees")(mssqlDB, Sequelize.DataTypes);

module.exports = {
    EmployeeMYSQL,
    EmployeeMSSQL
};
