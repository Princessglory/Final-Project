const mongoose = require('mongoose');

const CollectorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vehicleType: { type: String },
  licensePlate: { type: String },
  availability: { type: Boolean, default: true },
  serviceAreas: [{ type: String }] // cities or areas
}, { timestamps: true });

module.exports = mongoose.model('Collector', CollectorSchema);