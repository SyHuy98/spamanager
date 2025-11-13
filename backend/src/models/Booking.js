const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: [true, 'Vui lòng chọn khách hàng']
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: [true, 'Vui lòng chọn dịch vụ']
  },
  staff: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff'
  },
  date: {
    type: Date,
    required: [true, 'Vui lòng chọn ngày']
  },
  time: {
    type: String,
    required: [true, 'Vui lòng chọn giờ']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'no-show'],
    default: 'pending'
  },
  packageType: {
    type: String,
    enum: ['5session', '2year', 'lifetime']
  },
  sessionNumber: {
    type: Number,
    default: 1
  },
  notes: {
    type: String,
    trim: true
  },
  cancellationReason: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
bookingSchema.index({ date: 1, time: 1 });
bookingSchema.index({ customer: 1 });
bookingSchema.index({ staff: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
