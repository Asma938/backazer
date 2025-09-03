module.exports = (sequelize, DataTypes) => {
  const Match = sequelize.define('Match', {
    date: DataTypes.DATE,
    scoreA: DataTypes.INTEGER,
    scoreB: DataTypes.INTEGER,
    teamAId: DataTypes.INTEGER,
    teamBId: DataTypes.INTEGER,
    winnerId: DataTypes.INTEGER
  });

  return Match;
};