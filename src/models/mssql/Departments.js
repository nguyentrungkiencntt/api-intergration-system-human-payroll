const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Departments', {
    DepartmentID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    DepartmentName: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'Departments',
    schema: 'dbo',
    timestamps: true,
    indexes: [
      {
        name: "PK__Departme__B2079BCD4AD01802",
        unique: true,
        fields: [
          { name: "DepartmentID" },
        ]
      },
    ]
  });
};
