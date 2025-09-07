const express = require('express');
var router = express.Router();
//const Sequileze = require('sequilize')
const db = require('../db/db');
var table = 0;
var addKey = 0
const lodash = require('lodash')
var valueName = ""


/* GET home page. */
router.get('/', function(req, res, next) {
  db.table.getAllTables().then(result => {
    res.render('index', { title: 'Express', tables: result });
  })
});

router.get('/Page/:id', async function(req, res, next) {
    try {
      const id = req.params.id;
      table = id;
      
      // Получаем информацию о таблице
      const thisTable = await db.table.getOneTableById(id);
      if (!thisTable) {
        throw new Error('Таблица не найдена');
      }
  
      // Получаем поля и значения
      const fields = await db.field.getAllFields(id);
      const values = await db.value.getAllValuesByTableId(id);
      const groupedValues = lodash.groupBy(values, 'object_id');
      
      const idFieldValues = {};
await Promise.all(fields.map(async (el, i) => {
  if (el.field_type === 'key' && el.idKey !== null) {
    idFieldValues[el.id] = await db.value.getAllValuesByFieldId(el.idKey);
  }
}));

// Преобразуем значения (если поле — ключ, ищем displayValue)
Object.values(groupedValues).forEach(row => {
  row.forEach(val => {
    const field = fields.find(f => f.id === val.record_field_id);
    if (field?.field_type === 'key') {
      const linkedValues = idFieldValues[field.id] || [];
      const matched = linkedValues.find(v => v.object_id == val.value);
      val.displayValue = matched ? matched.value : `ID ${val.value}`;
    } else {
      val.displayValue = val.value;
    }
  });
});

  
      // Рендерим страницу с ВСЕМИ необходимыми данными
      res.render('Page', { 
        fields: fields, 
        values: groupedValues, 
        selectValues: idFieldValues,
        thisTable: thisTable // Убедитесь, что передаете thisTable
      });
      
    } catch (error) {
      console.error(error);
      next(error); // Передаем ошибку дальше
    }
  });

router.post('/addOne/:id', async function(req,res,next){
  const table_id = req.params.id;
  const myIds = req.body.myIds
  const myParams = req.body.myParams
  db.value.addOneValue(myIds,myParams,table_id).then(result=>{
    res.redirect(`/Page/${table}`)
  })
})

router.get('/changeOne', async function(req, res, next) {
  const objectId = req.query.objectid;
  const tableId = req.query.table;
  const idFieldValues = {};

  try {
      const fields = await db.field.getAllFields(tableId);
      const values = await db.value.getAllValuesByObjId(objectId);

      await Promise.all(fields.map(async (field) => {
          if (field.idKey !== null) {
              const rawValues = await db.value.getAllValuesByFieldId(field.idKey);

              // Преобразование моделей в простые объекты
              idFieldValues[field.id] = rawValues.map(v => ({
                  id: v.object_id,
                  value: v.value
              }));
          }
      }));

      res.render('Change', {
          fieldList: fields,
          valueList: values,
          idValues: idFieldValues
      });
  } catch (error) {
      console.error('Ошибка в /changeOne:', error);
      next(error);
  }
});


router.post('/change', async function(req,res,next) {
    const myIds = req.body.myIds
    const myParams = req.body.myParams
    db.value.changeValues(myIds,myParams).then((result)=>{
        res.redirect(`/Page/${table}`)
    })
})
router.get('/TableEdit/:id', async function(req,res,next) {
    const id = req.params.id;
    const tableInfo = await db.table.getOneTableById(id)
    db.field.getAllFields(id).then(field => {
        res.render('TableEdit', { fields: field, thisTable: tableInfo});   
    })
})
router.get('/addFieldPage', async function(req, res, next) {
    addKey = 0;
    
    // Получаем все таблицы кроме текущей
    const tables = await db.table.getAllTables();
    const otherTables = tables.filter(t => t.id != table);
    
    res.render('AddField', {
        name: "",
        key: addKey,
        tables: otherTables  // Передаем список таблиц для выбора
    });
});

// При выборе таблицы для связи
router.post('/selectTableForLink', async function(req, res) {
    const selectedTableId = req.body.tableId;
    
    // Получаем поля из выбранной таблицы
    const fields = await db.field.getAllFields(selectedTableId);
    
    res.json({
        success: true,
        fields: fields
    });
});
router.post('/addField', async function(req, res, next) {
    const { name, Type, linkTable, linkField } = req.body;
    
    try {
        // Валидация
        if (!name || !Type) {
            throw new Error('Не заполнены обязательные поля');
        }

        if (Type === "key") {
            if (!linkTable) {
                throw new Error('Для поля типа "ключ" необходимо выбрать таблицу');
            }
            
            await db.field.addField(name, Type, linkField || null, table);
        } else {
            await db.field.addField(name, Type, null, table);
        }
        
        await db.value.addValuesToNewField(table);
        return res.redirect(`/Page/${table}`);
        
    } catch (error) {
        console.error('Ошибка при создании поля:', error);
        const tables = await db.table.getAllTables();
        return res.render('AddField', {
            name,
            key: Type === "key" ? 1 : 0,
            tables: tables.filter(t => t.id != table),
            error: error.message
        });
    }
});
router.post('/delete/:id',async function(req,res,next){
    const id = req.params.id;
    db.value.deleteValues(id).then(result=>{
        res.redirect(`/Page/${table}`)
    })
})
router.get('/changeFieldPage',async function (req,res,next) {
    const fieldId = req.query.myParam;
    db.field.getFieldById(fieldId).then(field=>{
        res.render('FieldEdit',{field:field})
    })
})
router.post('/changeField',async function (req,res,next) {
    const fieldName = req.body.name
    const fieldType = req.body.type
    const fieldId = req.body.fieldId

    db.field.changeField(fieldId,fieldName,fieldType,table).then(result=>{
        res.redirect(`/Page/${table}`)
    })
})
router.post('/deleteField/:id',async function(req,res,next) {
    const id = req.params.id;
    db.field.deleteField(id).then(result=>{
        res.redirect(`/Page/${table}`)
    })
})
router.get('/addTable',async function(req,res,next){
    res.render('AddTable')
})
router.post('/addTable',async function(req,res,next) {
    const tableName = req.body.name
    db.table.addOne(tableName).then(result=>{
        res.redirect(`/`)
    })
})
router.post('/deleteTable',async function(req,res,next) {
    db.table.deleteOne(table).then(result=>{
        res.redirect(`/`)
    })
})
// Получение полей для выбранной таблицы
// Получение полей таблицы
router.post('/getFieldsForTable', async (req, res) => {
    try {
      const { tableId } = req.body;
      const fields = await db.field.getAllFields(tableId);
      res.json({ fields });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  });
  
  // Получение значений поля
  router.post('/getValuesForField', async (req, res) => {
    try {
      const { fieldId } = req.body;
      const values = await db.value.getAllValuesByFieldId(fieldId);
      res.json({ values });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  });
  router.post('/getFirstFieldForTable', async (req, res) => {
    try {
      const { tableId } = req.body;
      const field = await db.field.findOne({
        where: { record_type_id: tableId },
        order: [['id', 'ASC']] // Берем первое поле по ID
      });
      if (!field) {
        return res.status(400).json({ error: 'У выбранной таблицы нет полей' });
      }
      res.json({ field });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  });
  router.get('/getFieldValues/:fieldId', async (req, res) => {
    try {
        const { fieldId } = req.params;
        const values = await db.value.findAll({
            where: { record_field_id: fieldId },
            attributes: ['id', 'value'],
            group: ['value'] // Убираем дубликаты
        });
        
        res.json(values);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});
module.exports = router;
