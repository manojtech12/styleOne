# StyleOne — AI-Powered Full Stack E-Commerce

StyleOne is a full-stack e-commerce application that combines online shopping with AI-powered product discovery and user authentication.

## Features

- Product browsing and category filtering
- AI-powered fashion search using Groq AI
- Product search through REST APIs
- Dynamic product details
- Shopping cart management
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Persistent login state
- Responsive user interface
- Contact and About pages

## Technology Stack

### Frontend
- React.js
- JavaScript (ES6+)
- React Router
- Context API
- HTML5 and CSS3
- Vite

### Backend
- Node.js
- Express.js
- SQLite
- JSON Web Tokens (JWT)
- bcrypt

### External APIs
- Groq AI
- Fake Store API

## Application Architecture

React Frontend → Express REST API → SQLite Database

The Express backend also communicates with Groq AI and the Fake Store API for intelligent product discovery.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/signup | Register a user |
| POST | /api/login | Authenticate a user |
| GET | /api/profile | Protected user profile |
| GET | /api/products | Fetch and search products |
| POST | /api/ai/search | AI-powered product search |

## Authentication Workflow

1. Users register with a username, email and password.
2. Passwords are hashed using bcrypt.
3. User details are stored in SQLite.
4. Login credentials are verified by the backend.
5. A JWT is generated after successful authentication.
6. React Context manages the authentication state.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/manojtech12/styleOne.git
cd styleOne
npm install
```

Start the frontend:

```bash
npm run dev
```

Open another terminal and start the backend:

```bash
cd server
npm install
node server.js
```

Create a `.env` file inside the server folder with the required environment variables:

```env
GROQ_API_KEY=your_api_key
AI_MODEL=your_model_name
JWT_SECRET=your_generated_secret
```

## Learning Outcomes

- Full-stack application development
- REST API design and integration
- React state management
- Database operations
- User authentication
- AI API integration
- Git and GitHub version control

## Project Status

Functional portfolio project built to demonstrate full-stack development skills. The contact form is a frontend demonstration.

## Author

Manoj

GitHub: https://github.com/manojtech12
