const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');
const Service = require('./Service');
const Client = require('./Client');

const Review = sequelize.define('Review', {
  Код: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Оценка: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  Комментарий: {
    type: DataTypes.STRING(255)
  },
  КодУслуги: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Service,
      key: 'Код'
    }
  },
  КодКлиента: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Client,
      key: 'Код'
    }
  },
  Дата: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  tableName: 'Отзывы',
  timestamps: false
});


Review.belongsTo(Service, { foreignKey: 'КодУслуги' });
Review.belongsTo(Client, { foreignKey: 'КодКлиента' });

module.exports = Review;
