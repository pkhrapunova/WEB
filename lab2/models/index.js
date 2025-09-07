const Sequelize = require('sequelize'); 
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

sequelize.authenticate()
  .then(() => {
    console.log('Подключение к базе данных успешно установлено!');
  })
  .catch((error) => {
    console.error('Не удалось подключиться к базе данных:', error);
  });

const Client = sequelize.define('Client', {
  Код: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  Фамилия: {
    type: Sequelize.STRING(50),
    allowNull: false,
  },
  Имя: {
    type: Sequelize.STRING(50),
    allowNull: false,
  },
  Телефон: {
    type: Sequelize.STRING(50),
  },
}, {
  tableName: 'Клиенты',
  timestamps: false,
});

const Service = sequelize.define('Service', {
  Код: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Название: {
    type: Sequelize.STRING(80),
    allowNull: false
  },
  Цена: {
    type: Sequelize.DECIMAL,
    allowNull: false,
    validate: {
      min: 0
    }
  }
}, {
  tableName: 'Услуги',
  timestamps: false
});

const Review = sequelize.define('Review', {
  Код: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  Оценка: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  Комментарий: {
    type: Sequelize.STRING(255),
  },
  КодКлиента: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: Client,
      key: 'Код',
    },
  },
  КодУслуги: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: Service,
      key: 'Код'
    }
  },
}, {
  tableName: 'Отзывы',
  timestamps: false,
});

// Связи между отзывами и клиентами/услугами
Review.belongsTo(Service, { foreignKey: 'КодУслуги' });
Review.belongsTo(Client, { foreignKey: 'КодКлиента' });

/* ========================= */
/* Новый функционал: EAV модели */
/* ========================= */

// Модель типа записи (Record Type)
const RecordType = sequelize.define('RecordType', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  descr: {
    type: Sequelize.STRING,
    allowNull: false
  }
}, {
  tableName: 'record_type',
  timestamps: false,
  freezeTableName: true
});

// Модель сущности (Entity)
const Entity = sequelize.define('Entity', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  record_type_id: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: 'record_type',
      key: 'id'
    }
  }
}, {
  tableName: 'entity',
  timestamps: false,
  freezeTableName: true
});

// Модель поля записи (Record Fields)
const RecordField = sequelize.define('RecordField', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  record_type_id: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: 'record_type',
      key: 'id'
    }
  },
  field_type: {
    type: Sequelize.STRING,
    allowNull: false
  }
}, {
  tableName: 'record_fields',
  timestamps: false,
  freezeTableName: true
});

// Модель значения поля (Field Values)
const FieldValue = sequelize.define('FieldValue', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  entity_id: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: 'entity',
      key: 'id'
    }
  },
  record_type_id: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: 'record_type',
      key: 'id'
    }
  },
  field_id: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: 'record_fields',
      key: 'id'
    }
  },
  field_value: {
    type: Sequelize.STRING,
    allowNull: false
  }
}, {
  tableName: 'field_values',
  timestamps: false,
  freezeTableName: true
});

// Настройка связей между моделями

Entity.belongsTo(RecordType, { foreignKey: 'record_type_id' });


RecordField.belongsTo(RecordType, { foreignKey: 'record_type_id' });


FieldValue.belongsTo(RecordType, { foreignKey: 'record_type_id' });


FieldValue.belongsTo(Entity, { foreignKey: 'entity_id' });


FieldValue.belongsTo(RecordField, { foreignKey: 'field_id' });

/* ========================= */
/* Экспорт моделей */
/* ========================= */
module.exports = { 
  sequelize, 
  Client, 
  Review, 
  Service,
  RecordType,
  Entity,
  RecordField,
  FieldValue
};
