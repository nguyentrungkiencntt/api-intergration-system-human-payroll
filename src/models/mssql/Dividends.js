const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Dividends', {
    DividendID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    EmployeeID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Employees',
        key: 'EmployeeID'
      }
    },
    DividendAmount: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false
    },
    DividendDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'Dividends',
    schema: 'dbo',
    timestamps: true,
    indexes: [
      {
        name: "PK__Dividend__E519C77845F446D4",
        unique: true,
        fields: [
          { name: "DividendID" },
        ]
      },
    ]
  });
};
