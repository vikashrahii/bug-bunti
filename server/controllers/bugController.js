const { validationResult } = require('express-validator');
const Bug = require('../models/Bug');
const Submission = require('../models/Submission');

// GET /api/bugs
exports.getBugs = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const [bugs, total] = await Promise.all([
      Bug.find(filter)
        .populate('creator', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Bug.countDocuments(filter),
    ]);

    res.json({
      bugs,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/bugs/:id
exports.getBug = async (req, res, next) => {
  try {
    const bug = await Bug.findById(req.params.id)
      .populate('creator', 'name email')
      .populate('winningSubmission');

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    const submissions = await Submission.find({ bug: bug._id })
      .populate('submitter', 'name')
      .sort({ createdAt: -1 });

    res.json({ bug, submissions });
  } catch (err) {
    next(err);
  }
};

// POST /api/bugs
exports.createBug = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { title, description, bountyAmount } = req.body;

    const bug = await Bug.create({
      title,
      description,
      bountyAmount,
      creator: req.user._id,
    });

    await bug.populate('creator', 'name');

    res.status(201).json(bug);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/bugs/:id/status
exports.updateBugStatus = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    if (bug.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the creator can update status' });
    }

    bug.status = req.body.status;
    await bug.save();

    res.json(bug);
  } catch (err) {
    next(err);
  }
};
