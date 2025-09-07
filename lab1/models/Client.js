const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');

const Client = sequelize.define('Client', {
  Код: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Фамилия: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  Имя: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  Телефон: {
    type: DataTypes.STRING(50)
  }
}, {
  tableName: 'Клиенты',
  timestamps: false
});

module.exports = Client;
