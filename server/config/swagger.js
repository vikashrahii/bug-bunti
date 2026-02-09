const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bug Bunti API',
      version: '1.0.0',
      description: 'Bug Bounty Platform API - Post bugs with bounty rewards, submit solutions, and earn rewards.',
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Development server' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            totalRewards: { type: 'number' },
            rewards: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  bugId: { type: 'string' },
                  amount: { type: 'number' },
                  awardedAt: { type: 'string', format: 'date-time' },
                },
              },
            },
          },
        },
        Bug: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            bountyAmount: { type: 'number' },
            status: { type: 'string', enum: ['Open', 'In Review', 'Closed'] },
            creator: { type: 'object' },
            submissionCount: { type: 'number' },
            isRewarded: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Submission: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            bug: { type: 'string' },
            submitter: { type: 'object' },
            description: { type: 'string' },
            proofLinks: { type: 'array', items: { type: 'string' } },
            proofFiles: { type: 'array', items: { type: 'string' } },
            isWinner: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
  },
  apis: ['./routes/*.js'],
};

module.exports = swaggerJsdoc(options);
