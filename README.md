# Bug Bunti

A full-stack Bug Bounty platform where users can post bugs with bounty rewards, others submit solutions with proof, and the bug creator approves a winner who earns the bounty.

## Tech Stack

- **Backend:** Node.js, Express 5, MongoDB, Mongoose, JWT
- **Frontend:** React 19, Vite, React Router, Axios
- **Docs:** Swagger / OpenAPI 3.0

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally (default: `mongodb://localhost:27017/bug-bunti`)

### Installation

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Configuration

Edit `server/.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/bug-bunti
JWT_SECRET=change_this_to_a_random_secret_string
```

### Running

```bash
# Start backend (port 5000)
cd server
npm run dev

# Start frontend (port 5173)
cd client
npm run dev
```

- **Frontend:** http://localhost:5173
- **Swagger API Docs:** http://localhost:5000/api-docs

## Database ER Diagram

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String name
        String email UK
        String password
        Array rewards
        Number totalRewards
        Date createdAt
    }

    BUG {
        ObjectId _id PK
        String title
        String description
        Number bountyAmount
        String status "Open | In Review | Closed"
        ObjectId creator FK
        ObjectId winningSubmission FK
        Number submissionCount
        Boolean isRewarded
        Date createdAt
    }

    SUBMISSION {
        ObjectId _id PK
        ObjectId bug FK
        ObjectId submitter FK
        String description
        Array proofLinks
        Array proofFiles
        Boolean isWinner
        Date createdAt
    }

    USER ||--o{ BUG : "creates"
    USER ||--o{ SUBMISSION : "submits"
    BUG ||--o{ SUBMISSION : "has"
    BUG ||--o| SUBMISSION : "winningSubmission"
    USER ||--o{ USER : "rewards[]  →  Bug"
```

### Relationships

| Relationship | Type | Description |
|---|---|---|
| User → Bug | One-to-Many | A user creates multiple bugs |
| User → Submission | One-to-Many | A user submits solutions to bugs |
| Bug → Submission | One-to-Many | A bug receives multiple submissions |
| Bug → Submission | One-to-One | A bug has at most one winning submission |
| User.rewards[] → Bug | Many-to-Many | A user's reward history references bugs they solved |

### Approval Flow

```mermaid
stateDiagram-v2
    [*] --> Open : Bug Created
    Open --> InReview : First Submission Received
    InReview --> InReview : More Submissions
    InReview --> Closed : Creator Approves a Submission
    Open --> Closed : Creator Approves a Submission

    state Closed {
        [*] --> SubmissionMarkedWinner
        SubmissionMarkedWinner --> BugMarkedRewarded
        BugMarkedRewarded --> RewardAddedToWinner
    }
```

## API Endpoints

### Auth (`/api/auth`)

| Method | Path        | Auth | Description          |
|--------|-------------|------|----------------------|
| POST   | `/register` | No   | Register user        |
| POST   | `/login`    | No   | Login, returns JWT   |
| GET    | `/me`       | Yes  | Get current profile  |

### Bugs (`/api/bugs`)

| Method | Path           | Auth         | Description                   |
|--------|----------------|--------------|-------------------------------|
| GET    | `/`            | No           | List bugs (filter, paginate)  |
| GET    | `/:id`         | No           | Bug detail + submissions      |
| POST   | `/`            | Yes          | Create bug                    |
| PATCH  | `/:id/status`  | Yes (creator)| Update bug status             |

### Submissions (`/api/bugs/:bugId/submissions`)

| Method | Path                 | Auth         | Description                    |
|--------|----------------------|--------------|--------------------------------|
| POST   | `/`                  | Yes          | Submit solution (multipart)    |
| PATCH  | `/:subId/approve`    | Yes (creator)| Approve winner, award bounty   |

## Project Structure

```
bug-bunti/
├── client/                  # React frontend (Vite)
│   └── src/
│       ├── api/             # Axios instance
│       ├── components/      # Layout, Bugs, Auth, Common
│       ├── context/         # AuthContext
│       ├── hooks/           # useAuth
│       ├── pages/           # All page components
│       └── styles/          # Global CSS
├── server/
│   ├── config/              # DB connection, Swagger config
│   ├── controllers/         # Auth, Bug, Submission logic
│   ├── middleware/           # Auth, error handler, multer upload
│   ├── models/              # User, Bug, Submission schemas
│   ├── routes/              # Express routes with Swagger docs
│   ├── validators/          # Express-validator rules
│   ├── uploads/             # Proof file storage
│   └── server.js            # Entry point
└── README.md
```

## Features

- User registration & login with JWT authentication
- Create bug bounties with title, description, and reward amount
- Browse bugs with status filtering (Open / In Review / Closed) and pagination
- Submit solutions with description, proof links, and file uploads (images/PDFs)
- Bug creator approves winning submission — bounty awarded automatically
- User profile with total rewards and reward history
- Swagger UI for API exploration and testing
