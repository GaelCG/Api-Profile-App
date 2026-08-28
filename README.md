# 🤖 Camper Bot Profile API

A small but production-minded REST API built with **Node.js + Express**.

This project started from a basic Express routing exercise and was structured as a clean GitHub portfolio project with automated tests, Docker support, health checks, and a clear separation between the application and server entry points.

## ✨ Features

- REST-style HTTP endpoints
- Express 5
- JSON API response
- Automated API tests with Jest + Supertest
- Health-check endpoint
- JSON 404 responses
- Environment-based port configuration
- Docker support
- Clean project structure

## 🧱 Project structure

```text
camper-bot-profile-api/
├── src/
│   ├── app.js
│   └── server.js
├── tests/
│   └── app.test.js
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

## 🚀 Run locally

Requirements:

- Node.js 20+
- npm

Install dependencies:

```bash
npm install
```

Start the API:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

## 🔌 API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Homepage |
| GET | `/hobbies` | Camper Bot hobbies |
| GET | `/skills` | Camper Bot skills |
| GET | `/api/profile` | Profile JSON |
| GET | `/api/health` | Service health |
| GET | `/*` | JSON 404 response |

### Example

```bash
curl http://localhost:3000/api/profile
```

Response:

```json
{
  "name": "Camper Bot",
  "hobbies": ["cycling", "boating", "guitar"],
  "skills": ["JavaScript", "Node.js", "Express.js"]
}
```

## 🧪 Tests

Run the complete test suite:

```bash
npm test
```

The tests cover:

- HTTP status codes
- Response bodies
- JSON structure
- Health checks
- Unknown routes

## 🐳 Docker

Build and run:

```bash
docker compose up --build
```

Then open:

```text
http://localhost:3000/api/profile
```

## 🧠 What this project demonstrates

This repository demonstrates practical backend fundamentals:

- HTTP methods and status codes
- Express routing
- Middleware
- REST API design
- JSON serialization
- Automated API testing
- Environment configuration
- Containerization
- Basic production-oriented project structure

## 🔮 Possible next steps

To evolve this into a stronger portfolio project:

1. Convert the project to TypeScript.
2. Add a PostgreSQL database.
3. Add CRUD operations for profiles.
4. Add request validation with Zod.
5. Add authentication with JWT.
6. Add structured logging.
7. Add GitHub Actions CI.
8. Deploy the API to Google Cloud Run or Railway.
9. Add OpenAPI/Swagger documentation.
10. Add rate limiting and security headers.

## 📄 License

MIT
