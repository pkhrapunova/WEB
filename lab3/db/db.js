const { Sequelize } = require('sequelize');


const sequelize = new Sequelize('admin_polina', 'polina', 'polina', {
  host: 'DESKTOP-U9E74DJ\\SQLEXPRESS',
  dialect: 'mssql',
  dialectOptions: {
    options: {
      encrypt: false, 
      trustServerCertificate: true, 
    },
  },
  logging: false,
});

const Table = require("./table")(sequelize)
const Field = require("./field")(sequelize)
const Value = require("./value")(sequelize)

module.exports = {
    sequelize : sequelize,
    table : Table,
    field : Field,
    value : Value,
}

sequelize.sync({force: false}).then(()=>{
    console.log("Подключено")
}).catch(err =>{})