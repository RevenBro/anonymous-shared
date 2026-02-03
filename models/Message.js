const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  recipientId: {
    type: Number,
    required: true,
    index: true
  },
  senderId: {
    type: Number,
    default: null
  },
  content: {
    type: String,
    required: true
  },
  messageType: {
    type: String,
    enum: ['text', 'media'],
    default: 'text'
  },
  
  // Media
  mediaType: {
    type: String,
    enum: ['photo', 'audio', 'animation', 'document', null],
    default: null
  },
  fileId: {
    type: String,
    default: null,
    index: true
  },
  fileName: {
    type: String,
    default: null
  },
  fileSize: {
    type: Number,
    default: 0
  },
  
  // Moderatsiya
  isFlagged: {
    type: Boolean,
    default: false
  },
  flagReason: {
    type: String,
    default: null
  },
  isModerated: {
    type: Boolean,
    default: false
  },
  moderatedAt: {
    type: Date,
    default: null
  },
  
  isDeleted: {
    type: Boolean,
    default: false,
    index: true
  },
  hasReplied: {
    type: Boolean,
    default: false
  },
  
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
});

const Message = mongoose.models.Message || mongoose.model('Message', messageSchema);

module.exports = Message;