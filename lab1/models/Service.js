const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');

const Service = sequelize.define('Service', {
  Код: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Название: {
    type: DataTypes.STRING(80),
    allowNull: false
  },
  Цена: {
    type: DataTypes.DECIMAL,
    allowNull: false,
    validate: {
      min: 0
    }
  }
}, {
  tableName: 'Услуги',
  timestamps: false
});

module.exports = Service;
