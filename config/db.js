const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('backend_app', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql'
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// 👉 Importation des modèles
db.User = require('../models/User')(sequelize, DataTypes);
db.Team = require('../models/Team')(sequelize, DataTypes);
db.Equipment = require('../models/Equipment')(sequelize, DataTypes);
db.Payment = require('../models/Payment')(sequelize, DataTypes);
db.Tournament = require('../models/Tournament')(sequelize, DataTypes);
db.Match = require('../models/Match')(sequelize, DataTypes);
db.Player = require('../models/Player')(sequelize, DataTypes);
db.Participation = require('../models/Participation')(sequelize, DataTypes);

// 👉 Associations

// 🔁 Anciennes associations
db.User.belongsTo(db.Team, {
  foreignKey: {
    name: 'teamId',
    allowNull: true
  }
});
db.Team.hasMany(db.User, {
  foreignKey: {
    name: 'teamId',
    allowNull: true
  }
});

db.Team.hasMany(db.Equipment, {
  foreignKey: 'teamId'
});
db.Equipment.belongsTo(db.Team, {
  foreignKey: 'teamId'
});

db.User.hasMany(db.Payment, {
  foreignKey: 'userId'
});
db.Payment.belongsTo(db.User, {
  foreignKey: 'userId'
});

// 🔁 Nouvelles associations

// Team - Player
db.Team.hasMany(db.Player);
db.Player.belongsTo(db.Team);

// User - Player
db.Player.belongsTo(db.User);
db.User.hasMany(db.Player);

// Tournament - Team
db.Tournament.hasMany(db.Team);
db.Team.belongsTo(db.Tournament);

// Tournament - Match
db.Tournament.hasMany(db.Match);
db.Match.belongsTo(db.Tournament);

// Match - Teams (A, B, Winner)
db.Match.belongsTo(db.Team, { as: 'TeamA', foreignKey: 'teamAId' });
db.Match.belongsTo(db.Team, { as: 'TeamB', foreignKey: 'teamBId' });
db.Match.belongsTo(db.Team, { as: 'Winner', foreignKey: 'winnerId' });

// Tournament - Participation
db.Tournament.hasMany(db.Participation);
db.Participation.belongsTo(db.Tournament);

// User - Participation
db.User.hasMany(db.Participation);
db.Participation.belongsTo(db.User);

module.exports = db;