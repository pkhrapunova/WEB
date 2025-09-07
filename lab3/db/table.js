const { Sequelize } = require("sequelize");

module.exports = function (sequelize) {
  const Table = sequelize.define(
    "Table",
    {
      id: {
        primaryKey: true,
        autoIncrement: true,
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING(30),
      },
    },
    {
      timestamps: false,
      tableName: "RecordType",
      freezeTableName: true,
    }
  );
  Table.getOneTableById = function (id) {
    return Table.findByPk(id);
  };

  Table.getAllTables = async function () {
    return Table.findAll();
  };
  Table.addOne = async function (name) {
    return await Table.create({
      name: name,
    });
  };
  Table.deleteOne = async function (id) {
    await sequelize.models.Value.destroy({
      where: {
        record_type_id: id,
      },
    });
    await sequelize.models.Field.destroy({
      where: {
        record_type_id: id,
      },
    });
    return Table.destroy({
      where: {
        id: id,
      },
    });
  };
  return Table;
};
