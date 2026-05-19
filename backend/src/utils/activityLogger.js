const UserActivity = require('../models/UserActivity');

const logActivity = async ({ req, user, action, entity, entityId = '', details = '' }) => {
  try {
    await UserActivity.create({
      user: user?._id || user || undefined,
      action,
      entity,
      entityId: entityId ? String(entityId) : '',
      details,
      ipAddress: req?.ip || ''
    });
  } catch (error) {
    console.error('Activity logging failed:', error.message);
  }
};

module.exports = logActivity;
