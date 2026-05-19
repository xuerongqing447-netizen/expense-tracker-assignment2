const mongoose = require('mongoose');

const userActivitySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: String },
    details: { type: String },
    ipAddress: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('UserActivity', userActivitySchema);
