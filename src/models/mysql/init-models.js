var DataTypes = require("sequelize").DataTypes;
var _attendance = require("./attendance");
var _departments = require("./departments");
var _employees = require("./employees");
var _positions = require("./positions");
var _salaries = require("./salaries");

function initModels(sequelize) {
  var attendance = _attendance(sequelize, DataTypes);
  var departments = _departments(sequelize, DataTypes);
  var employees = _employees(sequelize, DataTypes);
  var positions = _positions(sequelize, DataTypes);
  var salaries = _salaries(sequelize, DataTypes);

  employees.belongsTo(departments, { as: "Department", foreignKey: "DepartmentID"});
  departments.hasMany(employees, { as: "employees", foreignKey: "DepartmentID"});
  attendance.belongsTo(employees, { as: "Employee", foreignKey: "EmployeeID"});
  employees.hasMany(attendance, { as: "attendances", foreignKey: "EmployeeID"});
  salaries.belongsTo(employees, { as: "Employee", foreignKey: "EmployeeID"});
  employees.hasMany(salaries, { as: "salaries", foreignKey: "EmployeeID"});
  employees.belongsTo(positions, { as: "Position", foreignKey: "PositionID"});
  positions.hasMany(employees, { as: "employees", foreignKey: "PositionID"});

  return {
    attendance,
    departments,
    employees,
    positions,
    salaries,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
