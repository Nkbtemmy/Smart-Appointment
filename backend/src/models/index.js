
const Sequelize = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/appointmentdb', {
  dialect: 'postgres',
  logging: false
});

const db = {};

db.User = require('./user')(sequelize, Sequelize.DataTypes);
db.Appointment = require('./appointment')(sequelize, Sequelize.DataTypes);

db.User.hasMany(db.Appointment, { foreignKey: 'userId' });
db.Appointment.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
