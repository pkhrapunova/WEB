const express = require('express');
const path = require('path');
const { sequelize, Client, Review, Service } = require('./models');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ------------------------------------------------------------------------------------------------
app.get('/clients', async (req, res) => {
  try {
    const clients = await Client.findAll();
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения клиентов' });
  }
});

app.get('/clients/:id', async (req, res) => {
  try {
      const client = await Client.findByPk(req.params.id);
      if (client) {
          res.json(client);
      } else {
          res.status(404).json({ error: 'Клиент не найден' });
      }
  } catch (error) {
      res.status(500).json({ error: 'Ошибка получения клиента' });
  }
});
app.post('/clients', async (req, res) => {
  try {
    const { Фамилия, Имя, Телефон } = req.body;
    const newClient = await Client.create({ Фамилия, Имя, Телефон });
    res.status(201).json(newClient);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка добавления клиента' });
  }
});
app.put('/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { Фамилия, Имя, Телефон } = req.body;

    const client = await Client.findByPk(id);
    if (!client) {
      return res.status(404).json({ error: 'Клиент не найден' });
    }


    client.Фамилия = Фамилия || client.Фамилия;
    client.Имя = Имя || client.Имя;
    client.Телефон = Телефон || client.Телефон;

    await client.save();

    res.json(client);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления клиента' });
  }
});
app.delete('/clients/:id', async (req, res) => {
  try {
      const clientId = req.params.id;

      // Проверяем, есть ли отзывы у клиента
      const reviews = await Review.findAll({
          where: { КодКлиента: clientId }
      });

      if (reviews.length > 0) {
          return res.status(400).json({ error: "Невозможно удалить клиента, так как у него есть отзывы." });
      }

      // Если отзывов нет, удаляем клиента
      const client = await Client.findByPk(clientId);
      if (!client) {
          return res.status(404).json({ error: 'Клиент не найден' });
      }

      await client.destroy();
      res.status(200).json({ message: 'Клиент удален' });
  } catch (error) {
      res.status(500).json({ error: 'Ошибка удаления клиента' });
  }
});

//-------------------------------------------------------------------------
app.get("/services", async (req, res) => {
  try {
    const services = await Service.findAll();
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: "Ошибка получения услуг" });
  }
});
app.get("/services/:id", async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (service) {
      res.json(service);
    } else {
      res.status(404).json({ error: "Услуга не найдена" });
    }
  } catch (error) {
    res.status(500).json({ error: "Ошибка при получении услуги" });
  }
});
app.post("/services", async (req, res) => {
  try {
    const { Название, Цена } = req.body;
    const newService = await Service.create({ Название, Цена });
    res.status(201).json(newService);
  } catch (error) {
    res.status(500).json({ error: "Ошибка добавления услуги" });
  }
});
app.put("/services/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { Название, Цена } = req.body;

    const service = await Service.findByPk(id);
    if (!service) {
      return res.status(404).json({ error: "Услуга не найдена" });
    }

    service.Название = Название || service.Название;
    service.Цена = Цена || service.Цена;

    await service.save();
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: "Ошибка обновления услуги" });
  }
});
app.delete('/services/:id', async (req, res) => {
  try {
      const serviceId = req.params.id;

      // Проверяем, есть ли отзывы для услуги
      const reviews = await Review.findAll({
          where: { КодУслуги: serviceId }
      });

      if (reviews.length > 0) {
          return res.status(400).json({ error: "Невозможно удалить услугу, так как у нее есть отзывы." });
      }

      // Если отзывов нет, удаляем услугу
      const service = await Service.findByPk(serviceId);
      if (!service) {
          return res.status(404).json({ error: 'Услуга не найдена' });
      }

      await service.destroy();
      res.status(200).json({ message: 'Услуга удалена' });
  } catch (error) {
      res.status(500).json({ error: 'Ошибка удаления услуги' });
  }
});
// ----------------------------------------------------------------------------------------

app.get("/reviews/:id", async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id, {
      include: [Client, Service]
    });

    if (review) {
      res.json(review);
    } else {
      res.status(404).json({ error: "Отзыв не найден" });
    }
  } catch (error) {
    res.status(500).json({ error: "Ошибка при получении отзыва" });
  }
});
app.post("/reviews", async (req, res) => {
  try {
    const { Оценка, Комментарий, КодКлиента, КодУслуги } = req.body;
    const newReview = await Review.create({ Оценка, Комментарий, КодКлиента, КодУслуги });
    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json({ error: "Ошибка добавления отзыва" });
  }
});
app.put("/reviews/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { Оценка, Комментарий, КодКлиента, КодУслуги } = req.body;

    const review = await Review.findByPk(id);
    if (!review) {
      return res.status(404).json({ error: "Отзыв не найден" });
    }

    review.Оценка = Оценка || review.Оценка;
    review.Комментарий = Комментарий || review.Комментарий;
    review.КодКлиента = КодКлиента || review.КодКлиента;
    review.КодУслуги = КодУслуги || review.КодУслуги;

    await review.save();
    res.json(review);
  } catch (error) {
    res.status(500).json({ error: "Ошибка обновления отзыва" });
  }
});
app.delete("/reviews/:id", async (req, res) => {
  try {
    const reviewId = req.params.id;
    const review = await Review.findByPk(reviewId);
    if (!review) {
      return res.status(404).json({ error: "Отзыв не найден" });
    }

    await review.destroy();
    res.status(200).json({ message: "Отзыв удален" });
  } catch (error) {
    res.status(500).json({ error: "Ошибка удаления отзыва" });
  }
});


app.get('/reviews', async (req, res) => {
  try {
      const { clientId, serviceId } = req.query;
      let whereClause = {};

      if (clientId) {
          whereClause.КодКлиента = clientId; // Фильтр по клиенту
      }
      if (serviceId) {
          whereClause.КодУслуги = serviceId; // Фильтр по услуге
      }

      const reviews = await Review.findAll({
          where: whereClause, // Применяем фильтр
          include: [
              {
                  model: Client, // Включаем данные клиента
                  attributes: ['Фамилия', 'Имя'] // Выбираем только фамилию и имя
              },
              {
                  model: Service, // Включаем данные услуги
                  attributes: ['Название'] // Выбираем только название
              }
          ]
      });

      res.json(reviews);
  } catch (error) {
      res.status(500).json({ error: "Ошибка получения отзывов" });
  }
});
//----------------------------------------------------------------------------
//RecordType
// Создание типа записи
app.post('/recordtypes', async (req, res) => {
  try {
    const { descr } = req.body;
    const newRecordType = await RecordType.create({ descr });
    res.status(201).json(newRecordType);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка добавления типа записи' });
  }
});

// Получение всех типов записей
app.get('/recordtypes', async (req, res) => {
  try {
    const recordTypes = await RecordType.findAll();
    res.json(recordTypes);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения типов записей' });
  }
});

// Получение типа записи по id
app.get('/recordtypes/:id', async (req, res) => {
  try {
    const recordType = await RecordType.findByPk(req.params.id);
    if (recordType) {
      res.json(recordType);
    } else {
      res.status(404).json({ error: 'Тип записи не найден' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения типа записи' });
  }
});

// Обновление типа записи
app.put('/recordtypes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { descr } = req.body;

    const recordType = await RecordType.findByPk(id);
    if (!recordType) {
      return res.status(404).json({ error: 'Тип записи не найден' });
    }

    recordType.descr = descr || recordType.descr;

    await recordType.save();
    res.json(recordType);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления типа записи' });
  }
});

// Удаление типа записи
app.delete('/recordtypes/:id', async (req, res) => {
  try {
    const recordTypeId = req.params.id;
    const recordType = await RecordType.findByPk(recordTypeId);
    if (!recordType) {
      return res.status(404).json({ error: 'Тип записи не найден' });
    }

    await recordType.destroy();
    res.status(200).json({ message: 'Тип записи удален' });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка удаления типа записи' });
  }
});
//----------------------------------------------------------------------------
//record field
// Создание поля записи
app.post('/recordfields', async (req, res) => {
  try {
    const { record_type_id, field_type } = req.body;
    const newRecordField = await RecordField.create({ record_type_id, field_type });
    res.status(201).json(newRecordField);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка добавления поля записи' });
  }
});

// Получение всех полей записи
app.get('/recordfields', async (req, res) => {
  try {
    const recordFields = await RecordField.findAll();
    res.json(recordFields);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения полей записи' });
  }
});

// Получение поля записи по id
app.get('/recordfields/:id', async (req, res) => {
  try {
    const recordField = await RecordField.findByPk(req.params.id);
    if (recordField) {
      res.json(recordField);
    } else {
      res.status(404).json({ error: 'Поле записи не найдено' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения поля записи' });
  }
});

// Обновление поля записи
app.put('/recordfields/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { record_type_id, field_type } = req.body;

    const recordField = await RecordField.findByPk(id);
    if (!recordField) {
      return res.status(404).json({ error: 'Поле записи не найдено' });
    }

    recordField.record_type_id = record_type_id || recordField.record_type_id;
    recordField.field_type = field_type || recordField.field_type;

    await recordField.save();
    res.json(recordField);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления поля записи' });
  }
});

// Удаление поля записи
app.delete('/recordfields/:id', async (req, res) => {
  try {
    const recordFieldId = req.params.id;
    const recordField = await RecordField.findByPk(recordFieldId);
    if (!recordField) {
      return res.status(404).json({ error: 'Поле записи не найдено' });
    }

    await recordField.destroy();
    res.status(200).json({ message: 'Поле записи удалено' });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка удаления поля записи' });
  }
});
//----------------------------------------------------------------------------
// Добавление значения поля
app.post('/fieldvalues', async (req, res) => {
  try {
    const { entity_id, record_type_id, field_id, field_value } = req.body;
    const newFieldValue = await FieldValue.create({ entity_id, record_type_id, field_id, field_value });
    res.status(201).json(newFieldValue);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка добавления значения поля' });
  }
});

// Получение всех значений полей
app.get('/fieldvalues', async (req, res) => {
  try {
    const fieldValues = await FieldValue.findAll();
    res.json(fieldValues);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения значений полей' });
  }
});

// Получение значения поля по id
app.get('/fieldvalues/:id', async (req, res) => {
  try {
    const fieldValue = await FieldValue.findByPk(req.params.id);
    if (fieldValue) {
      res.json(fieldValue);
    } else {
      res.status(404).json({ error: 'Значение поля не найдено' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения значения поля' });
  }
});

// Обновление значения поля
app.put('/fieldvalues/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { entity_id, record_type_id, field_id, field_value } = req.body;

    const fieldValue = await FieldValue.findByPk(id);
    if (!fieldValue) {
      return res.status(404).json({ error: 'Значение поля не найдено' });
    }

    fieldValue.entity_id = entity_id || fieldValue.entity_id;
    fieldValue.record_type_id = record_type_id || fieldValue.record_type_id;
    fieldValue.field_id = field_id || fieldValue.field_id;
    fieldValue.field_value = field_value || fieldValue.field_value;

    await fieldValue.save();
    res.json(fieldValue);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления значения поля' });
  }
});

// Удаление значения поля
app.delete('/fieldvalues/:id', async (req, res) => {
  try {
    const fieldValueId = req.params.id;
    const fieldValue = await FieldValue.findByPk(fieldValueId);
    if (!fieldValue) {
      return res.status(404).json({ error: 'Значение поля не найдено' });
    }

    await fieldValue.destroy();
    res.status(200).json({ message: 'Значение поля удалено' });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка удаления значения поля' });
  }
});
//----------------------------------------------------------------------------
//entitie
// Создание сущности
app.post('/entities', async (req, res) => {
  try {
    const { record_type_id } = req.body;
    const newEntity = await Entity.create({ record_type_id });
    res.status(201).json(newEntity);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка добавления сущности' });
  }
});

// Получение всех сущностей
app.get('/entities', async (req, res) => {
  try {
    const entities = await Entity.findAll();
    res.json(entities);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения сущностей' });
  }
});

// Получение сущности по id
app.get('/entities/:id', async (req, res) => {
  try {
    const entity = await Entity.findByPk(req.params.id);
    if (entity) {
      res.json(entity);
    } else {
      res.status(404).json({ error: 'Сущность не найдена' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения сущности' });
  }
});

// Обновление сущности
app.put('/entities/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { record_type_id } = req.body;

    const entity = await Entity.findByPk(id);
    if (!entity) {
      return res.status(404).json({ error: 'Сущность не найдена' });
    }

    entity.record_type_id = record_type_id || entity.record_type_id;

    await entity.save();
    res.json(entity);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления сущности' });
  }
});

// Удаление сущности
app.delete('/entities/:id', async (req, res) => {
  try {
    const entityId = req.params.id;
    const entity = await Entity.findByPk(entityId);
    if (!entity) {
      return res.status(404).json({ error: 'Сущность не найдена' });
    }

    await entity.destroy();
    res.status(200).json({ message: 'Сущность удалена' });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка удаления сущности' });
  }
});

//----------------------------------------------------------------------------
const PORT = 3000;
app.listen(PORT, async () => {
  try {
    await sequelize.sync();
    console.log(`Server is running on http://localhost:${PORT}`);
  } catch (error) {
    console.error('Ошибка подключения к базе данных:', error);
  }
});