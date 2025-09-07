const { Sequelize } = require('sequelize');

module.exports = function(sequelize) {
    const Field = sequelize.define("Field", {
        id: {
            primaryKey: true,
            autoIncrement: true,
            type: Sequelize.INTEGER
        },
        name: {
            type: Sequelize.STRING(30)
        },
        field_type: {
            type: Sequelize.STRING(30) // 'string', 'int', 'key', etc.
        },
        idKey: {
            type: Sequelize.INTEGER // ID поля, на которое ссылается ключ
        },
        record_type_id: {
            type: Sequelize.INTEGER // ID таблицы, которой принадлежит это поле
        },
    }, {
        timestamps: false,
        tableName: "RecordField",
        freezeTableName: true
    });

    // Получить все поля конкретной таблицы
    Field.getAllFields = function(id) {
        return Field.findAll({
            where: {
                record_type_id: id
            }
        });
    };

    // Получить поле по ID
    Field.getFieldById = function(id) {
        return Field.findByPk(id);
    };

    // Получить все поля, не принадлежащие данной таблице (для выбора связей)
    Field.getAllFieldsNotFromThisTable = function(id) {
        return Field.findAll({
            where: {
                record_type_id: {
                    [Sequelize.Op.ne]: id 
                }
            }
        });
    };

    // Добавить новое поле
    Field.addField = async function(name, type, idKey, tableId) {
        return await Field.create({
            name: name,
            field_type: type,
            idKey: idKey || null, // если не передано — null
            record_type_id: tableId
        });
    };

    // Изменить поле
    Field.changeField = async function(id, name, type, tableId) {
        return Field.update({
            name: name,
            field_type: type,
            idKey: null, // всегда сбрасываем ссылку при смене типа
            record_type_id: tableId
        }, {
            where: {
                id: id
            }
        });
    };

    // Удалить поле и все связанные с ним значения
    Field.deleteField = async function(id) {
        await sequelize.models.Value.destroy({
            where: {
                record_field_id: id
            }
        });
        return Field.destroy({
            where: {
                id: id
            }
        });
    };

    return Field;
};
