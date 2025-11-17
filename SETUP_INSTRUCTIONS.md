# Image Upload Service API - Setup Instructions

## 🚀 Firebase Setup Guide

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select existing project
3. Enable Firestore Database
4. Go to Project Settings (gear icon) → Service Accounts

### Step 2: Generate Service Account Key
1. Click "Generate new private key"
2. Save the JSON file securely (don't commit to Git)
3. Extract the following values from the JSON file:

```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "your-private-key-id",
  "private_key": "-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com",
  "client_id": "your-client-id",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%40your-project-id.iam.gserviceaccount.com"
}
```

### Step 3: Set Environment Variables
Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\\nYour private key here\\n-----END PRIVATE KEY-----\\n
# Note: Replace \n in the private key with actual newlines or use \\n for escaping
```

## ☁️ Cloudinary Setup Guide

### Step 1: Create Cloudinary Account
1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for a free account
3. Go to Dashboard to get your credentials

### Step 2: Get Cloudinary Credentials
Find these values in your Cloudinary Dashboard:
- Cloud Name
- API Key
- API Secret

### Step 3: Set Environment Variables
Add to your `.env` file:

```bash
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

## 🔧 Installation & Running

### Install Dependencies
```bash
npm install
```

### Run in Development Mode
```bash
npm run dev
```

### Run in Production Mode
```bash
npm start
```

### Test the API
Visit: `http://localhost:5000/health`

## 📁 Project Structure
```
image-upload-service-api/
├── src/
│   ├── config/
│   │   ├── cloudinary.js    # Cloudinary configuration
│   │   ├── firebase.js      # Firebase configuration
│   │   └── multer.js        # Multer upload configuration
│   ├── controllers/
│   │   └── image.controller.js  # Request handlers
│   ├── services/
│   │   └── image.service.js     # Business logic
│   ├── routes/
│   │   └── image.routes.js        # API routes
│   └── utils/
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env.example          # Environment variables template
└── README.md             # Documentation
```