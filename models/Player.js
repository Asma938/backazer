module.exports = (sequelize, DataTypes) => {
  const Player = sequelize.define('Player', {
    pseudo: DataTypes.STRING
  });

  return Player;
};