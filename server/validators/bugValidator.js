const { body } = require('express-validator');

exports.createBugValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 5000 })
    .withMessage('Description cannot exceed 5000 characters'),
  body('bountyAmount')
    .isNumeric()
    .withMessage('Bounty must be a number')
    .custom((val) => val >= 0)
    .withMessage('Bounty cannot be negative'),
];

exports.updateStatusValidator = [
  body('status')
    .isIn(['Open', 'In Review', 'Closed'])
    .withMessage('Status must be Open, In Review, or Closed'),
];
