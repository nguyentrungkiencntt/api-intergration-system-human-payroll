var DataTypes = require("sequelize").DataTypes;
var _Departments = require("./Departments");
var _Dividends = require("./Dividends");
var _Employees = require("./Employees");
var _Positions = require("./Positions");

function initModels(sequelize) {
  var Departments = _Departments(sequelize, DataTypes);
  var Dividends = _Dividends(sequelize, DataTypes);
  var Employees = _Employees(sequelize, DataTypes);
  var Positions = _Positions(sequelize, DataTypes);

  Employees.belongsTo(Departments, { as: "Department", foreignKey: "DepartmentID"});
  Departments.hasMany(Employees, { as: "Employees", foreignKey: "DepartmentID"});
  Dividends.belongsTo(Employees, { as: "Employee", foreignKey: "EmployeeID"});
  Employees.hasMany(Dividends, { as: "Dividends", foreignKey: "EmployeeID"});
  Employees.belongsTo(Positions, { as: "Position", foreignKey: "PositionID"});
  Positions.hasMany(Employees, { as: "Employees", foreignKey: "PositionID"});

  return {
    Departments,
    Dividends,
    Employees,
    Positions,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
