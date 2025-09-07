const { Sequelize } = require('sequelize');

module.exports = function(sequelize){
    const Value = sequelize.define("Value", {
        id: {
            primaryKey: true,
            autoIncrement: true,
            type: Sequelize.INTEGER
        },
        value: {
            type: Sequelize.STRING(30)
        },
        object_id:{
            type: Sequelize.INTEGER
        },
        record_field_id: {
            type: Sequelize.INTEGER
        },
        record_type_id: {
            type: Sequelize.INTEGER
        },
    }, {
        timestamps: false,
        tableName: "FieldValue",
        freezeTableName: true
    });
    Value.getAllValues = function() {
        return Value.findAll();
    };
    Value.getAllValuesByObjId = function(id){
        return Value.findAll({
            where: {
                object_id: id
            }})
    }
    Value.getAllValuesByTableId = function(id){
        return Value.findAll({
            where: {
                record_type_id: id
            }})
    }
    Value.getAllValuesByFieldId = function(id){
        return Value.findAll({
            where: {
                record_field_id: id
            }})
    }
    Value.addOneValue = async function(myIds, myParams, table_id){
        const maxObjectId = await Value.max('object_id')
        const paramsToQuery = myParams.map((param, index)=>{
            return{value : param,
            object_id : maxObjectId+1,
            record_field_id : myIds[index],
            record_type_id : table_id}
        })
        await Value.bulkCreate(paramsToQuery)
    }
    
    
    Value.addValuesToNewField = async function(table) {
        const maxField = await this.sequelize.models.Field.max('id');
        const uniqueObjectIds = await this.findAll({
            attributes: ['object_id'],
            where: { record_type_id: table },
            group: ['object_id']
        });
    
        // Добавляем проверку на существование maxField
        if (!maxField) {
            throw new Error('Не найдено поле для связи');
        }
    
        const valuesToCreate = uniqueObjectIds.map(obj => ({
            value: "", // или null, или значение по умолчанию
            object_id: obj.object_id,
            record_field_id: maxField,
            record_type_id: table
        }));
    
        await this.bulkCreate(valuesToCreate);
    };
    Value.changeValues = async function(myIds, myParams) {
        const values = await Value.findAll({
            where: {
                id: myIds
            }
        });
    
        const fields = await sequelize.models.Field.findAll();
    
        await Promise.all(myIds.map(async (id, index) => {
            const current = values.find(v => v.id == id);
            const field = fields.find(f => f.id == current.record_field_id);
    
            let newValue = myParams[index];
    
            if (field.field_type === 'int' || field.field_type === 'float' || field.field_type === 'double') {
                newValue = Number(newValue);
            }
    
            if (field.field_type === 'key') {
                newValue = Number(newValue);
            }
    
            await Value.update({ value: newValue }, {
                where: { id }
            });
        }));
    }
    
    
    Value.deleteValues= async function(id) {
        return Value.destroy({
            where:{
                object_id: id
            }
        })
    }
    return Value
}