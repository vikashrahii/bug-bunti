const express = require('express');
const router = express.Router();
const {
  createSubmission,
  approveSubmission,
} = require('../controllers/submissionController');
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');

/**
 * @swagger
 * /api/bugs/{bugId}/submissions:
 *   post:
 *     summary: Submit a solution to a bug
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bugId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [description]
 *             properties:
 *               description:
 *                 type: string
 *               proofLinks:
 *                 type: string
 *                 description: JSON array of URLs
 *               proofFiles:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Up to 5 image/PDF files (max 5MB each)
 *     responses:
 *       201:
 *         description: Submission created
 *       400:
 *         description: Bug is closed or submitting to own bug
 */
router.post(
  '/:bugId/submissions',
  protect,
  upload.array('proofFiles', 5),
  createSubmission
);

/**
 * @swagger
 * /api/bugs/{bugId}/submissions/{subId}/approve:
 *   patch:
 *     summary: Approve a submission as winner (bug creator only)
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bugId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: subId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Submission approved, bug closed, reward granted
 *       403:
 *         description: Only bug creator can approve
 *       400:
 *         description: Bug already closed
 */
router.patch(
  '/:bugId/submissions/:subId/approve',
  protect,
  approveSubmission
);

module.exports = router;
