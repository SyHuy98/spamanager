const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: [true, 'Vui lòng nhập tên sản phẩm'],
    trim: true
  },
  category: {
    type: String,
    enum: ['powder', 'shaving-foam', 'disinfectant', 'paper-rolls', 'equipment', 'other'],
    required: true
  },
  quantity: {
    type: Number,
    required: [true, 'Vui lòng nhập số lượng'],
    min: 0,
    default: 0
  },
  unit: {
    type: String,
    required: true,
    default: 'pcs'
  },
  reorderLevel: {
    type: Number,
    required: [true, 'Vui lòng nhập mức đặt hàng lại'],
    default: 10
  },
  pricePerUnit: {
    type: Number,
    required: [true, 'Vui lòng nhập giá đơn vị'],
    default: 0
  },
  supplier: {
    name: String,
    phone: String,
    email: String
  },
  lastRestocked: {
    type: Date
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Virtual for checking if item needs reorder
inventorySchema.virtual('needsReorder').get(function() {
  return this.quantity <= this.reorderLevel;
});

// Ensure virtuals are included in JSON
inventorySchema.set('toJSON', { virtuals: true });
inventorySchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Inventory', inventorySchema);
