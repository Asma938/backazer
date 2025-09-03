module.exports = (sequelize, DataTypes) => {
  const Tournament = sequelize.define('Tournament', {
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    startDate: DataTypes.DATE,
    endDate: DataTypes.DATE,
  });

  Tournament.associate = models => {
    Tournament.hasMany(models.Match);
    Tournament.hasMany(models.Team);
  };

  return Tournament;
};