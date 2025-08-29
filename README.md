# Construction Defect Capture & AI Analysis

This full-stack project lets a site user capture a photo of a defect, sends it to n8n, uses Gemini to generate a description, and saves the record in MongoDB through a GraphQL API. Frontend: Next.js. Backend: Apollo Server + Mongoose. Automation: n8n.

---

## What’s included
- Next.js form with camera capture and upload
- n8n webhook integration (URL via env)
- Gemini analysis in n8n
- GraphQL backend to persist records

---

## Project Structure

```
root/
  backend/
    models/
    db.js
    resolvers.js
    schema.js
    server.js
  nextjs-frontend/
    src/
      app/
        page.tsx
        layout.tsx
      components/
        AnalysisForm.tsx
```

---

## Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- n8n instance
- Gemini API key

---

## 1) Backend

```bash
cd backend
npm install
npm start
```

GraphQL: `http://localhost:4000/graphql`

---

## 2) Frontend

```bash
cd nextjs-frontend
npm install
```

Create `nextjs-frontend/.env.local`:

```
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://YOUR_N8N/webhook/construction-defect
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
```

Run:

```bash
npm run dev
```

Visit `http://localhost:3000`.

---

## 3) n8n Workflow

Create a workflow:
- Webhook (POST) with Binary data enabled, path: `construction-defect`
- Gemini Vision node: input image from webhook binary, prompt to describe construction defects
- HTTP Request node → POST to GraphQL endpoint with mutation `createAnalysis`

Example GraphQL mutation body (JSON mode in n8n):

```json
{
  "query": "mutation($input: AnalysisInput!) { createAnalysis(input: $input) { id aiDescription imageUrl createdAt } }",
  "variables": {
    "input": {
      "name": "={{$json[\"name\"]}}",
      "email": "={{$json[\"email\"]}}",
      "phone": "={{$json[\"phone\"]}}",
      "imageUrl": "={{$json[\"imageUrl\"]}}",
      "aiDescription": "={{$json[\"geminiDescription\"]}}"
    }
  }
}
```

Return from the webhook:

```json
{ "status": "success", "id": "={{$json[\"id\"]}}", "description": "={{$json[\"geminiDescription\"]}}" }
```

---

## Notes
- The file input uses `capture="environment"` to open the rear camera on mobile.
- The frontend posts a `FormData` with `name`, `email`, `phone`, and `image` to the n8n webhook.
- n8n should upload/store the image (or generate a URL) and then call GraphQL to persist.

