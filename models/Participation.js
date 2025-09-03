module.exports = (sequelize, DataTypes) => {
  const Participation = sequelize.define('Participation', {
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending'
    }
  });

  return Participation;
};
