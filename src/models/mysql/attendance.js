const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('attendance', {
    AttendanceID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    EmployeeID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'employees',
        key: 'EmployeeID'
      }
    },
    WorkDays: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    AbsentDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    LeaveDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    AttendanceMonth: {
      type: DataTypes.DATEONLY,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'attendance',
    timestamps: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "AttendanceID" },
        ]
      },
      {
        name: "fk_attendance_employees_1",
        using: "BTREE",
        fields: [
          { name: "EmployeeID" },
        ]
      },
    ]
  });
};
