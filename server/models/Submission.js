const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema(
  {
    bug: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bug',
      required: true,
    },
    submitter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    proofLinks: [String],
    proofFiles: [String],
    isWinner: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

submissionSchema.index({ bug: 1, createdAt: -1 });
submissionSchema.index({ submitter: 1 });

module.exports = mongoose.model('Submission', submissionSchema);
