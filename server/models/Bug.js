const mongoose = require('mongoose');

const bugSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    bountyAmount: {
      type: Number,
      required: [true, 'Bounty amount is required'],
      min: [0, 'Bounty cannot be negative'],
    },
    status: {
      type: String,
      enum: ['Open', 'In Review', 'Closed'],
      default: 'Open',
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    winningSubmission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Submission',
    },
    submissionCount: {
      type: Number,
      default: 0,
    },
    isRewarded: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

bugSchema.index({ status: 1, createdAt: -1 });
bugSchema.index({ creator: 1 });

module.exports = mongoose.model('Bug', bugSchema);
