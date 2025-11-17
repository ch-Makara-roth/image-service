import imageService from '../services/image.service.js';

class ImageController {
  // Upload image
  async uploadImage(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No image file provided'
        });
      }

      const uploader = req.body.uploader || null;
      const result = await imageService.uploadImage(req.file, uploader);
      
      res.status(201).json(result);
    } catch (error) {
      console.error('Upload controller error:', error);
      if (error.code === 5) {
        return res.status(503).json({
          success: false,
          message: 'Firestore database not initialized. Enable Firestore in Firebase Console and ensure project ID matches.',
          error: error.message
        });
      }
      res.status(500).json({
        success: false,
        message: 'Failed to upload image',
        error: error.message
      });
    }
  }

  // Get all images
  async getAllImages(req, res) {
    try {
      const result = await imageService.getAllImages();
      res.status(200).json(result);
    } catch (error) {
      console.error('Get images controller error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve images',
        error: error.message
      });
    }
  }

  // Get single image by ID
  async getImageById(req, res) {
    try {
      const { id } = req.params;
      
      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Image ID is required'
        });
      }

      const result = await imageService.getImageById(id);
      
      if (!result.success) {
        return res.status(404).json(result);
      }
      
      res.status(200).json(result);
    } catch (error) {
      console.error('Get image controller error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve image',
        error: error.message
      });
    }
  }

  // Delete image
  async deleteImage(req, res) {
    try {
      const { id } = req.params;
      
      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Image ID is required'
        });
      }

      const result = await imageService.deleteImage(id);
      
      if (!result.success) {
        return res.status(404).json(result);
      }
      
      res.status(200).json(result);
    } catch (error) {
      console.error('Delete controller error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete image',
        error: error.message
      });
    }
  }
}

export default new ImageController();