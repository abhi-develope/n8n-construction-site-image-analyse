# AI Image Analysis Platform

This project is a full-stack solution for analyzing images using Gemini AI, storing results in a MongoDB database via a GraphQL backend, and automating the workflow with n8n. The frontend is built with Next.js (App Router), and the backend is a Node.js GraphQL API using Apollo Server and Mongoose.

---

## Features
- User submits a form with details and an image
- Image is uploaded to Cloudinary
- Gemini AI generates a description of the image
- Data (user info, image URL, AI description) is stored in MongoDB via GraphQL
- All automation is orchestrated by n8n

---

## Project Structure

```
root/
  backend/                # Node.js GraphQL backend
    models/
    db.js
    resolvers.js
    schema.js
    server.js
    package.json
  nextjs-frontend/        # Next.js frontend (App Router)
    src/
      app/
        page.tsx
        layout.tsx
      components/
        AnalysisForm.tsx
    package.json
  README.md
```

---

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB instance (local or cloud)
- Cloudinary account (for image storage)
- Gemini AI API access
- n8n instance (self-hosted or cloud)

---

## 1. Backend Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Create a `.env` file in `backend/`:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/ai-analysis
   PORT=4000
   ```

3. **Start the backend:**
   ```bash
   npm start
   # or
   node server.js
   ```

---

## 2. Frontend Setup

1. **Install dependencies:**
   ```bash
   cd nextjs-frontend
   npm install
   ```

2. **Create a `.env.local` file in `nextjs-frontend/`:**
   ```env
   NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/image-analysis
   ```

3. **Start the frontend:**
   ```bash
   npm run dev
   ```

4. **Access the app:**
   - Visit [http://localhost:3000](http://localhost:3000) to use the AI Image Analysis form.

---

## 3. n8n Workflow Setup

1. **Import the provided n8n workflow JSON.**
2. **Configure the following nodes:**
   - **Webhook Node:** Use the URL in your frontend `.env` as `NEXT_PUBLIC_N8N_WEBHOOK_URL`.
   - **Cloudinary Node:** Add your Cloudinary credentials.
   - **Gemini AI Node:** Add your Gemini AI API endpoint and credentials.
   - **GraphQL Node:** Set your backend GraphQL endpoint (e.g., `http://localhost:4000/graphql`).
3. **Activate the workflow.**

---

## 4. Environment Variables

### Backend (`backend/.env`)
```
MONGODB_URI=mongodb://localhost:27017/ai-analysis
PORT=4000
```

### Frontend (`nextjs-frontend/.env.local`)
```
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/image-analysis
```

---

## 5. Usage
1. Start backend and frontend servers.
2. Make sure n8n workflow is active.
3. Go to [http://localhost:3000](http://localhost:3000) and submit the form.
4. The image is uploaded, analyzed, and results are stored in your database.

---

## 6. Troubleshooting
- **Module errors:** Ensure all backend files use ES module syntax (`import`/`export`).
- **.env issues:** Double-check your environment variable names and values.
- **n8n errors:** Check the n8n execution logs for details.
- **Frontend not showing form:** Make sure you are using the `/app` directory and have added `"use client"` to your form component.

---

## 7. License
MIT
