
const mongoose=require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },       // Task title (mandatory)
  completed: { type: Boolean, default: false },  // Status (true/false)
  createdAt: { type: Date, default: Date.now }   // Auto timestamp
});

module.exports=mongoose.model('Task',taskSchema);