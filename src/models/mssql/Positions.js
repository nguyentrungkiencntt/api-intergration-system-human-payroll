const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Positions', {
    PositionID: {
      autoIncrement: true,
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
    tableName: 'Positions',
    schema: 'dbo',
    timestamps: true,
    indexes: [
      {
        name: "PK__Position__60BB9A5907278D3D",
        unique: true,
        fields: [
          { name: "PositionID" },
        ]
      },
    ]
  });
};
