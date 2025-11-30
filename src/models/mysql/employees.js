const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('employees', {
    EmployeeID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    FullName: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    DepartmentID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'departments',
        key: 'DepartmentID'
      }
    },
    PositionID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'positions',
        key: 'PositionID'
      }
    },
    Status: {
      type: DataTypes.STRING(50),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'employees',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "EmployeeID" },
        ]
      },
      {
        name: "fk_employees_departments_1",
        using: "BTREE",
        fields: [
          { name: "DepartmentID" },
        ]
      },
      {
        name: "fk_employees_positions_1",
        using: "BTREE",
        fields: [
          { name: "PositionID" },
        ]
      },
    ]
  });
};
