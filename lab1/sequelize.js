const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('admin_polina', 'admin_polina', 'eSin52geIQ', {
  host: '77.239.114.183',
  dialect: 'mysql',
  port: 3306,
  logging: false,
});

module.exports = sequelize;
