const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('positions', {
    PositionID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    PositionName: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'positions',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "PositionID" },
        ]
      },
    ]
  });
};
