const express = require('express');
const router = express.Router();
const {
  getBugs,
  getBug,
  createBug,
  updateBugStatus,
} = require('../controllers/bugController');
const {
  createBugValidator,
  updateStatusValidator,
} = require('../validators/bugValidator');
const protect = require('../middleware/auth');

/**
 * @swagger
 * /api/bugs:
 *   get:
 *     summary: List all bugs (with pagination & status filter)
 *     tags: [Bugs]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Open, In Review, Closed]
 *     responses:
 *       200:
 *         description: Paginated list of bugs
 *   post:
 *     summary: Create a new bug
 *     tags: [Bugs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description, bountyAmount]
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 200
 *               description:
 *                 type: string
 *                 maxLength: 5000
 *               bountyAmount:
 *                 type: number
 *                 minimum: 0
 *     responses:
 *       201:
 *         description: Bug created
 *       400:
 *         description: Validation error
 */
router.route('/').get(getBugs).post(protect, createBugValidator, createBug);

/**
 * @swagger
 * /api/bugs/{id}:
 *   get:
 *     summary: Get bug detail with submissions
 *     tags: [Bugs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Bug detail and submissions array
 *       404:
 *         description: Bug not found
 */
router.route('/:id').get(getBug);

/**
 * @swagger
 * /api/bugs/{id}/status:
 *   patch:
 *     summary: Update bug status (creator only)
 *     tags: [Bugs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [Open, In Review, Closed]
 *     responses:
 *       200:
 *         description: Status updated
 *       403:
 *         description: Only creator can update
 */
router.patch('/:id/status', protect, updateStatusValidator, updateBugStatus);

module.exports = router;
