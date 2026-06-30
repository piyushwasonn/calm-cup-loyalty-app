# Backend + Google Login Setup

## Current status

This project is a React/Vite frontend. The UI is usable, but the loyalty values are still mock data.

## Recommended architecture

Use this app as the customer frontend.
Use the owner/admin app as the admin panel only.
Use a real shared backend/database between them.

Recommended quick stack:

- Firebase Authentication: Google sign-in only
- Firestore: customers, points, rewards, orders, transactions
- Owner/admin app: reads and writes Firestore records
- Customer app: reads the signed-in customer profile and loyalty history

## Google-only login

Google sign-in has been added using Firebase Authentication.

Create a `.env.local` file from `.env.example` and add your Firebase web app values:

```bash
cp .env.example .env.local
```

Then fill:

```bash
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

In Firebase Console:

1. Create/select project
2. Go to Authentication
3. Enable Google provider only
4. Add your deployment domain under authorized domains

## Deployment

```bash
npm install
npm run build
```

Deploy the `dist` folder to Vercel, Netlify, Firebase Hosting, or your existing hosting provider.

## Data model suggestion

```txt
users/{uid}
  name
  email
  photoUrl
  points
  tier
  memberSince
  createdAt

users/{uid}/transactions/{transactionId}
  type: earn | redeem
  points
  description
  orderId
  createdAt

rewards/{rewardId}
  title
  pointsRequired
  active

orders/{orderId}
  userId
  items
  total
  status
  createdAt
```

## Important note

Do not make the owner app itself the backend unless it exposes secure APIs and role-based permissions. The better setup is: owner app = admin dashboard; Firebase/Firestore = backend.
