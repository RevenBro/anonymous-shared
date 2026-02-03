const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  telegramId: {
    type: Number,
    required: true,
    unique: true,
    index: true
  },
  username: {
    type: String,
    default: null
  },
  firstName: {
    type: String,
    default: null
  },
  lastName: {
    type: String,
    default: null
  },
  
  isBlocked: {
    type: Boolean,
    default: false
  },
  messageCount: {
    type: Number,
    default: 0
  },
  
  // ✅ PREMIUM FIELDS
  isPremium: {
    type: Boolean,
    default: false
  },
  premiumUntil: {
    type: Date,
    default: null
  },
  premiumType: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'unlimited', null],
    default: null
  },
  premiumStartedAt: {
    type: Date,
    default: null
  },
  
  // Admin panel - xayriyan premium
  giftedPremiumBy: {
    type: String,
    default: null
  },
  giftedPremiumAt: {
    type: Date,
    default: null
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Method: Premium muddati tugganmi
userSchema.methods.checkPremiumExpiry = function() {
  if (this.isPremium && this.premiumUntil) {
    if (new Date() > this.premiumUntil) {
      this.isPremium = false;
      this.premiumType = null;
      this.premiumUntil = null;
      return true;
    }
  }
  return false;
};

// Method: Premium berish
userSchema.methods.grantPremium = function(durationDays, type = 'monthly', grantedBy = 'admin') {
  const now = new Date();
  const expiryDate = new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000);
  
  this.isPremium = true;
  this.premiumUntil = expiryDate;
  this.premiumType = type;
  this.premiumStartedAt = now;
  this.giftedPremiumBy = grantedBy;
  this.giftedPremiumAt = now;
  this.updatedAt = now;
  
  return this;
};

// Method: Premium bekor qilish
userSchema.methods.revokePremium = function() {
  this.isPremium = false;
  this.premiumUntil = null;
  this.premiumType = null;
  this.giftedPremiumBy = null;
  this.updatedAt = new Date();
  
  return this;
};

userSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

module.exports = User;