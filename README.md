# Book Catalog API

A REST API for managing a catalog of books, with user login backed by hashed passwords. Built with Node.js, Express and MongoDB (via Mongoose).

Originally built in 2021–22 as a take-home technical assessment. See [Project history](#project-history) for what has changed since.

## Features

- List, retrieve, create, update and delete books
- User login that checks passwords hashed with bcrypt
- Passwords hashed automatically before a user is saved (Mongoose pre-save hook)
- Password hashes never included in API responses
- Seed routes that load starter books and users for local testing
- Models, controllers and configuration kept in separate folders

## Tech stack

| Area | Tools |
|---|---|
| Runtime | Node.js |
| Web framework | Express |
| Database | MongoDB (cloud-hosted, MongoDB Atlas) |
| ODM | Mongoose |
| Password hashing | bcryptjs |
| Configuration | dotenv |

## Getting started

### Prerequisites

- Node.js 18 or later
- A MongoDB database, such as a free MongoDB Atlas cluster

### Installation

```bash
git clone https://github.com/username/book-catalog-api.git
cd book-catalog-api
npm install
```

### Configuration

Copy the example environment file and fill in your own database details:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `MONGO_USER` | Database username |
| `MONGO_PASS` | Database password |
| `MONGO_CLUSTER` | Cluster host, e.g. `cluster0.xxxxx.mongodb.net` |
| `MONGO_DB` | Database name |
| `PORT` | Optional. Defaults to `3000` |

`.env` is listed in `.gitignore` and is never committed.

### Run

```bash
npm start
```

The server starts on `http://localhost:3000`.

### Load sample data

With the server running, open these once to add starter data:

```
http://localhost:3000/api/setupBooks
http://localhost:3000/api/setupUsers
```

## API reference

All responses are JSON.

### Books

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/api/books` | List all books | 200 |
| GET | `/api/book/:id` | Get one book by ID | 200 |
| POST | `/api/books` | Create a book | 201 |
| PATCH | `/api/book/:id` | Update a book | 200 |
| DELETE | `/api/book/:id` | Delete a book | 200 |

A book has these fields:

| Field | Type | Rules |
|---|---|---|
| `author` | String | Required |
| `title` | String | Required |
| `pricing` | Number | 0 or more |

### Users

| Method | Endpoint | Description | Success |
|---|---|---|---|
| POST | `/api/users/login` | Log in with email and password | 200 |
| GET | `/api/users/:username` | Get a user's public profile | 200 |

### Seed data

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/setupBooks` | Insert three starter books |
| GET | `/api/setupUsers` | Insert two starter users |

### Errors

| Status | When |
|---|---|
| 400 | Invalid input, a malformed ID, or a failed login |
| 404 | The book or user does not exist |
| 500 | Unexpected server error |

Error responses look like this:

```json
{ "error": "Book not found" }
```

### Examples

Create a book:

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"author": "Jane Doe", "title": "Example Title", "pricing": 12}'
```

Update a book's price:

```bash
curl -X PATCH http://localhost:3000/api/book/<id> \
  -H "Content-Type: application/json" \
  -d '{"pricing": 15}'
```

Log in:

```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email": "testuser101", "password": "testuser101"}'
```

## Project structure

```
book-catalog-api/
├── app.js                    # Express app setup and database connection
├── config/
│   └── index.js              # Builds the MongoDB connection string from .env
├── controllers/
│   ├── apiController.js      # Book and user routes
│   └── setupController.js    # Seed routes
├── models/
│   ├── bookModel.js          # Book schema
│   └── userModel.js          # User schema, password hashing and login check
├── .env.example              # Required environment variables
└── package.json
```

## Security notes

- Database credentials are read from environment variables, never from committed files.
- Passwords are hashed with bcrypt before they are stored.
- Password hashes are removed from every API response.
- A failed login returns the same message whether the email or the password was wrong.
- The seed routes and sample accounts are for local development only. Remove them or disable them before any public deployment.

## Project history

**2021–22: original version.** Built as a take-home technical assessment:

- Endpoints to list, retrieve, update and delete books
- Seed routes for starter books and users
- User login with bcrypt-hashed passwords
- Models, controllers and configuration in separate folders

**2026: updates for publication.**

- Added a create-book endpoint (`POST /api/books`)
- Added schema validation for book fields
- Replaced `throw` inside callbacks with async/await, try/catch and clear HTTP error responses
- Moved database credentials from a config file to environment variables
- Removed password hashes from API responses
- Fixed bugs in the book model, the login lookup and the price field name
- Replaced the `body-parser` package with Express's built-in `express.json()`
- Moved book IDs for update and delete from the request body into the URL

## License

MIT
