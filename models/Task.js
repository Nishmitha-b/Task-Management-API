const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  due_date: Date,
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);