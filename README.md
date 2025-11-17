# Image Upload Service API - Complete Documentation

## 📋 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Upload Image
**POST** `/upload`

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body:
  - `image` (file, required): Image file (jpg, jpeg, png, gif, webp)
  - `uploader` (string, optional): Name/ID of uploader

**Response:**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "data": {
    "upload": {
      "public_id": "uploads/abc123",
      "version": 1234567890,
      "signature": "signature_here",
      "width": 1920,
      "height": 1080,
      "format": "jpg",
      "resource_type": "image",
      "created_at": "2024-01-01T12:00:00Z",
      "tags": [],
      "bytes": 1024000,
      "type": "upload",
      "etag": "etag_here",
      "placeholder": false,
      "url": "http://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
      "secure_url": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
      "original_filename": "original_filename"
    },
    "cloudinaryUrl": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
    "metadata": {
      "id": "uploads/abc123",
      "public_id": "uploads/abc123",
      "filename": "original_filename.jpg",
      "secure_url": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
      "size": 1024000,
      "mimetype": "image/jpeg",
      "uploader": "John Doe",
      "createdAt": "2024-01-01T12:00:00Z"
    }
  }
}
```

#### 2. Get All Images
**GET** `/images`

**Response:**
```json
{
  "success": true,
  "message": "Images retrieved successfully",
  "data": [
    {
      "id": "uploads/abc123",
      "public_id": "uploads/abc123",
      "filename": "image1.jpg",
      "secure_url": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
      "size": 1024000,
      "mimetype": "image/jpeg",
      "uploader": "John Doe",
      "createdAt": "2024-01-01T12:00:00Z"
    }
  ]
}
```

#### 3. Get Single Image
**GET** `/images/:id`

**Response:**
```json
{
  "success": true,
  "message": "Image retrieved successfully",
  "data": {
    "id": "uploads/abc123",
    "public_id": "uploads/abc123",
    "filename": "image1.jpg",
    "secure_url": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
    "size": 1024000,
    "mimetype": "image/jpeg",
    "uploader": "John Doe",
    "createdAt": "2024-01-01T12:00:00Z"
  }
}
```

#### 4. Delete Image
**DELETE** `/images/:id`

**Response:**
```json
{
  "success": true,
  "message": "Image deleted successfully",
  "data": {
    "deletedId": "uploads/abc123",
    "deletedImage": {
      "id": "uploads/abc123",
      "public_id": "uploads/abc123",
      "filename": "image1.jpg",
      "secure_url": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
      "size": 1024000,
      "mimetype": "image/jpeg",
      "uploader": "John Doe",
      "createdAt": "2024-01-01T12:00:00Z"
    }
  }
}
```

## 🧪 Testing with Postman

### Collection Setup
1. Create a new collection in Postman
2. Set base URL: `http://localhost:5000/api`
3. Add the following requests:

#### Upload Image Request
```
Method: POST
URL: {{base_url}}/upload
Body: form-data
Key: image (File type)
Key: uploader (Text type, optional)
```

#### Get All Images Request
```
Method: GET
URL: {{base_url}}/images
```

#### Get Single Image Request
```
Method: GET
URL: {{base_url}}/images/:id
```

#### Delete Image Request
```
Method: DELETE
URL: {{base_url}}/images/:id
```

## ⚛️ Testing with React

### Example React Component
```jsx
import React, { useState } from 'react';

function ImageUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);
    formData.append('uploader', 'React User');

    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      console.log('Upload result:', result);
      
      if (result.success) {
        alert('Image uploaded successfully!');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload Image'}
      </button>
    </div>
  );
}

export default ImageUpload;
```

## 🚀 Firebase Hosting Deployment

### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Step 2: Initialize Firebase
```bash
firebase login
firebase init hosting
```

### Step 3: Configure firebase.json
```json
{
  "hosting": {
    "public": "public",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "function": "api"
      }
    ]
  },
  "functions": {
    "source": ".",
    "runtime": "nodejs18"
  }
}
```

### Step 4: Create Firebase Functions Entry Point
Create `firebase-functions.js`:
```javascript
const functions = require('firebase-functions');
const app = require('./server.js');

exports.api = functions.https.onRequest(app);
```

### Step 5: Deploy
```bash
firebase deploy
```

## 🔧 Optional Improvements

### 1. Authentication
```javascript
// Add to routes
router.use('/images', authenticateToken);

// Middleware example
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }
  
  // Verify token logic here
  next();
};
```

### 2. Rate Limiting
```javascript
import rateLimit from 'express-rate-limit';

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: 'Too many upload attempts, please try again later'
});

router.post('/upload', uploadLimiter, upload.single('image'), imageController.uploadImage);
```

### 3. File Size Limit
Already implemented in multer config (5MB limit)

### 4. Image Optimization
```javascript
// Add to Cloudinary upload options
const result = await new Promise((resolve, reject) => {
  cloudinary.uploader.upload_stream(
    {
      folder: 'uploads',
      resource_type: 'image',
      allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
      transformation: [
        { width: 1920, height: 1080, crop: 'limit' },
        { quality: 'auto:good' }
      ]
    },
    (error, result) => {
      if (error) reject(error);
      else resolve(result);
    }
  ).end(file.buffer);
});
```

## 📊 Example Firestore Document Structure
```javascript
{
  "id": "uploads/abc123",
  "public_id": "uploads/abc123",
  "filename": "vacation-photo.jpg",
  "secure_url": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/uploads/abc123.jpg",
  "size": 2048000,
  "mimetype": "image/jpeg",
  "uploader": "john_doe",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

## 📝 Error Handling

### Common Error Responses
```json
// Invalid file type
{
  "success": false,
  "message": "Invalid file type. Only JPEG, JPG, PNG, GIF, and WebP images are allowed."
}

// File too large
{
  "success": false,
  "message": "File too large. Maximum size is 5MB"
}

// Image not found
{
  "success": false,
  "message": "Image not found"
}

// Server error
{
  "success": false,
  "message": "Failed to upload image",
  "error": "Detailed error message"
}
```

## 🎯 Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error