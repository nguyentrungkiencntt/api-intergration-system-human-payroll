const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Employees', {
    EmployeeID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    FullName: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    DateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    Gender: {
      type: DataTypes.STRING(10),
      allowNull: true
    },
    PhoneNumber: {
      type: DataTypes.STRING(15),
      allowNull: true
    },
    Email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: "UQ__Employee__A9D1053432061C1B"
    },
    HireDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    DepartmentID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Departments',
        key: 'DepartmentID'
      }
    },
    PositionID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Positions',
        key: 'PositionID'
      }
    },
    Status: {
      type: DataTypes.STRING(50),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'Employees',
    schema: 'dbo',
    timestamps: true,
    indexes: [
      {
        name: "PK__Employee__7AD04FF14A9AB906",
        unique: true,
        fields: [
          { name: "EmployeeID" },
        ]
      },
      {
        name: "UQ__Employee__A9D1053432061C1B",
        unique: true,
        fields: [
          { name: "Email" },
        ]
      },
    ]
  });
};
