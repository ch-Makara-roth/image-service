import cloudinary from '../config/cloudinary.js';
import { db } from '../config/firebase.js';
import { FieldValue } from 'firebase-admin/firestore';

class ImageService {
  // Upload image to Cloudinary and save metadata to Firestore
  async uploadImage(file, uploader = null) {
    try {
      // Upload to Cloudinary
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {
            folder: 'uploads',
            resource_type: 'image',
            allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp']
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(file.buffer);
      });

      // Use a Firestore-safe document id (no slashes allowed)
      const docId = result.public_id.replace(/\//g, '__');

      // Create metadata object
      const imageMetadata = {
        id: docId,
        public_id: result.public_id,
        filename: result.original_filename || file.originalname,
        secure_url: result.secure_url,
        size: file.size,
        mimetype: file.mimetype,
        uploader: uploader || null,
        createdAt: FieldValue.serverTimestamp()
      };

      // Save to Firestore
      await db.collection('images').doc(docId).set(imageMetadata);

      return {
        success: true,
        message: 'Image uploaded successfully',
        data: {
          upload: result,
          cloudinaryUrl: result.secure_url,
          metadata: imageMetadata
        }
      };
    } catch (error) {
      console.error('Upload error:', error);
      error.message = `Failed to upload image: ${error.message}`;
      throw error;
    }
  }

  // Get all images from Firestore
  async getAllImages() {
    try {
      const snapshot = await db.collection('images')
        .orderBy('createdAt', 'desc')
        .get();
      
      const images = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        images.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || null
        });
      });

      return {
        success: true,
        message: 'Images retrieved successfully',
        data: images
      };
    } catch (error) {
      console.error('Get images error:', error);
      throw new Error(`Failed to retrieve images: ${error.message}`);
    }
  }

  // Get single image by ID
  async getImageById(id) {
    try {
      const doc = await db.collection('images').doc(id).get();
      
      if (!doc.exists) {
        return {
          success: false,
          message: 'Image not found',
          data: null
        };
      }

      const data = doc.data();
      return {
        success: true,
        message: 'Image retrieved successfully',
        data: {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || null
        }
      };
    } catch (error) {
      console.error('Get image error:', error);
      throw new Error(`Failed to retrieve image: ${error.message}`);
    }
  }

  // Delete image from Cloudinary and Firestore
  async deleteImage(id) {
    try {
      // Get image data first
      const imageDoc = await db.collection('images').doc(id).get();
      
      if (!imageDoc.exists) {
        return {
          success: false,
          message: 'Image not found',
          data: null
        };
      }

      const imageData = imageDoc.data();

      // Delete from Cloudinary using stored public_id
      await cloudinary.uploader.destroy(imageData.public_id);

      // Delete from Firestore
      await db.collection('images').doc(id).delete();

      return {
        success: true,
        message: 'Image deleted successfully',
        data: {
          deletedId: id,
          deletedImage: imageData
        }
      };
    } catch (error) {
      console.error('Delete error:', error);
      throw new Error(`Failed to delete image: ${error.message}`);
    }
  }
}

export default new ImageService();