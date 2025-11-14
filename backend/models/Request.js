const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  wasteType: { type: String, required: true }, // e.g., electronics, batteries
  quantity: { type: Number, required: true },
  description: { type: String },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  },
  address: { type: String, required: true },
  status: { type: String, enum: ['pending', 'assigned', 'collected', 'completed'], default: 'pending' },
  assignedCollector: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  scheduledDate: { type: Date },
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
  price: { type: Number }
}, { timestamps: true });

RequestSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Request', RequestSchema);