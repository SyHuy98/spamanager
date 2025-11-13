const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vui lòng nhập tên dịch vụ'],
    trim: true
  },
  area: {
    type: String,
    required: [true, 'Vui lòng chọn vùng điều trị'],
    enum: ['leg', 'underarm', 'bikini', 'face', 'arm', 'back', 'chest', 'full-body']
  },
  price5Session: {
    type: Number,
    required: [true, 'Vui lòng nhập giá gói 5 buổi']
  },
  price2Year: {
    type: Number,
    required: [true, 'Vui lòng nhập giá gói 2 năm']
  },
  priceLifetime: {
    type: Number,
    required: [true, 'Vui lòng nhập giá gói trọn đời']
  },
  duration: {
    type: Number,
    required: [true, 'Vui lòng nhập thời gian (phút)'],
    default: 60
  },
  description: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
