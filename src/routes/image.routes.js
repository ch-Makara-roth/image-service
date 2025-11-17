import express from 'express';
import imageController from '../controllers/image.controller.js';
import upload from '../config/multer.js';

const router = express.Router();

// Upload image endpoint
router.post('/upload', upload.single('image'), imageController.uploadImage);

router.post('/images', upload.single('image'), imageController.uploadImage);

// Get all images endpoint
router.get('/images', imageController.getAllImages);

// Get single image by ID endpoint
router.get('/images/:id', imageController.getImageById);

// Delete image endpoint
router.delete('/images/:id', imageController.deleteImage);

export default router;