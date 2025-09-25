
module.exports = (sequelize, DataTypes) => {
  const Appointment = sequelize.define('Appointment', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    startsAt: { type: DataTypes.DATE, allowNull: false },
    durationMinutes: { type: DataTypes.INTEGER, defaultValue: 30 },
    status: { type: DataTypes.ENUM('Scheduled','Completed','Canceled'), defaultValue: 'Scheduled' },
    remindersSent: { type: DataTypes.INTEGER, defaultValue: 0 }
  });
  return Appointment;
};
