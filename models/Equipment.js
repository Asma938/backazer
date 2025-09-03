module.exports = (sequelize, DataTypes) => {
  const Equipment = sequelize.define("Equipment", {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING },
    price: { type: DataTypes.FLOAT, allowNull: false },
    quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
  });

  return Equipment;
};