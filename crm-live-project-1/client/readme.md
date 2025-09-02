# 🚀 Project Setup Guide

Welcome to the project! Follow these steps to run the app locally, use the mock API, and maintain code quality.

1. **Install dependencies**:

```bash
npm install

2.Run development server (frontend):

  npm run dev
Access at: http://localhost:5173
```

3. Run mock API server (in separate terminal):

npm run json-server

This serves db.json at: http://localhost:3000/users
You can access all mock endpoints (e.g. /users, /deals, etc.) from here.

🛠️ Development Workflow
Before Committing/Pushing:

npm run format # Format code with Prettier
npm run eslint # Check for linting errors

Create production build:

npm run build
