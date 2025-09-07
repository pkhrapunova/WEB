const sequelize = require('./sequelize');
const Client = require('./models/Client');
const Service = require('./models/Service');
const Review = require('./models/Review');

async function initDB() {
  try {
    await sequelize.authenticate();
    console.log(' Успешное подключение к БД');

    await sequelize.sync({ force: true }); 
    console.log(' Таблицы успешно созданы');

  } catch (error) {
    console.error(' Ошибка подключения к БД:', error);
  }
}

initDB();
