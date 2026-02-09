const Bug = require('../models/Bug');
const Submission = require('../models/Submission');
const User = require('../models/User');

// POST /api/bugs/:bugId/submissions
exports.createSubmission = async (req, res, next) => {
  try {
    const bug = await Bug.findById(req.params.bugId);

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    if (bug.status === 'Closed') {
      return res.status(400).json({ message: 'Bug is closed, no more submissions' });
    }

    if (bug.creator.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot submit to your own bug' });
    }

    const { description, proofLinks } = req.body;

    if (!description) {
      return res.status(400).json({ message: 'Description is required' });
    }

    const parsedLinks = proofLinks
      ? typeof proofLinks === 'string'
        ? JSON.parse(proofLinks)
        : proofLinks
      : [];

    const proofFiles = req.files
      ? req.files.map((f) => `/uploads/${f.filename}`)
      : [];

    const submission = await Submission.create({
      bug: bug._id,
      submitter: req.user._id,
      description,
      proofLinks: parsedLinks,
      proofFiles,
    });

    // Update bug
    bug.submissionCount += 1;
    if (bug.status === 'Open') {
      bug.status = 'In Review';
    }
    await bug.save();

    await submission.populate('submitter', 'name');

    res.status(201).json(submission);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/bugs/:bugId/submissions/:subId/approve
exports.approveSubmission = async (req, res, next) => {
  try {
    const bug = await Bug.findById(req.params.bugId);

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    if (bug.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the bug creator can approve' });
    }

    if (bug.status === 'Closed') {
      return res.status(400).json({ message: 'Bug is already closed' });
    }

    const submission = await Submission.findById(req.params.subId);

    if (!submission || submission.bug.toString() !== bug._id.toString()) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    // Mark submission as winner
    submission.isWinner = true;
    await submission.save();

    // Close bug and set winning submission
    bug.status = 'Closed';
    bug.winningSubmission = submission._id;
    bug.isRewarded = true;
    await bug.save();

    // Award reward to the submitter
    await User.findByIdAndUpdate(submission.submitter, {
      $push: {
        rewards: {
          bugId: bug._id,
          amount: bug.bountyAmount,
          awardedAt: new Date(),
        },
      },
      $inc: { totalRewards: bug.bountyAmount },
    });

    res.json({ message: 'Submission approved', submission, bug });
  } catch (err) {
    next(err);
  }
};
