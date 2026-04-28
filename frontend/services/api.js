/**
 * API service for communicating with backend services.
 */

import axios from 'axios';

const MODEL_SERVER_URL = process.env.NEXT_PUBLIC_MODEL_SERVER_URL || 'http://localhost:8080';
const DJANGO_API_URL = process.env.NEXT_PUBLIC_DJANGO_API_URL || 'http://localhost:8000';

// Create axios instances for each backend
const modelServerClient = axios.create({
  baseURL: MODEL_SERVER_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const djangoClient = axios.create({
  baseURL: DJANGO_API_URL,
  // Don't set Content-Type header - Axios will auto-detect and set multipart/form-data with boundary when needed
});

/**
 * Convert image file to normalized float array for the model.
 * @param {File} file - Image file
 * @param {number} width - Target width (default 128)
 * @param {number} height - Target height (default 128)
 * @returns {Promise<Float32Array>} Normalized float array
 */
export async function imageToFloatArray(file, width = 128, height = 128) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          const imageData = ctx.getImageData(0, 0, width, height);
          const pixels = imageData.data;
          
          // Convert RGBA to float array (normalize to 0-1)
          const floatArray = new Float32Array(width * height * 3);
          let idx = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            floatArray[idx++] = pixels[i] / 255;         // R
            floatArray[idx++] = pixels[i + 1] / 255;     // G
            floatArray[idx++] = pixels[i + 2] / 255;     // B
          }
          
          resolve(floatArray);
        } catch (error) {
          reject(error);
        }
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Make prediction using the Django API (which forwards to model server).
 * @param {File} imageFile - Image file
 * @param {string} filename - Original filename
 * @returns {Promise<Object>} Prediction results
 */
export async function predictImage(imageFile, filename) {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('filename', filename);
  
  try {
    const response = await djangoClient.post('/api/v1/predict/', formData);
    return response.data;
  } catch (error) {
    console.error('Prediction error:', error);
    throw new Error(error.response?.data?.error || 'Prediction failed');
  }
}

/**
 * Save prediction result to Django API.
 * @param {File} imageFile - Image file
 * @param {string} filename - Original filename
 * @param {Object} predictionResult - Result from model server
 * @param {string} notes - Optional notes
 * @returns {Promise<Object>} Saved prediction data
 */
export async function savePrediction(imageFile, filename, predictionResult, notes = '') {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('filename', filename);
  formData.append('result', predictionResult.class_label || 'INCONCLUSIVE');
  formData.append('confidence', predictionResult.confidence || 0);
  formData.append('tumor_probability', predictionResult.tumor_probability || 0);
  
  // Add class probabilities if available
  if (predictionResult.prediction && predictionResult.prediction.length === 4) {
    formData.append('glioma_probability', predictionResult.prediction[0] || 0);
    formData.append('meningioma_probability', predictionResult.prediction[1] || 0);
    formData.append('no_tumor_probability', predictionResult.prediction[2] || 0);
    formData.append('pituitary_probability', predictionResult.prediction[3] || 0);
  }
  
  if (notes) {
    formData.append('notes', notes);
  }
  
  try {
    const response = await djangoClient.post('/api/v1/history/save_prediction/', formData);
    return response.data;
  } catch (error) {
    console.error('Save prediction error:', error);
    throw new Error(error.response?.data?.error || 'Failed to save prediction');
  }
}

/**
 * Get prediction history with optional filters.
 * @param {number} page - Page number (default 1)
 * @param {number} pageSize - Items per page (default 10)
 * @param {string} result - Filter by result (optional)
 * @returns {Promise<Object>} Paginated predictions
 */
export async function getPredictionHistory(page = 1, pageSize = 10, result = null) {
  try {
    const params = new URLSearchParams({ page, page_size: pageSize });
    if (result) params.append('result', result);
    
    const response = await djangoClient.get(`/api/v1/history/?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Get history error:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch history');
  }
}

/**
 * Get single prediction detail.
 * @param {number|string} id - Prediction ID
 * @returns {Promise<Object>} Prediction details
 */
export async function getPredictionDetail(id) {
  try {
    const response = await djangoClient.get(`/api/v1/history/${id}/`);
    return response.data;
  } catch (error) {
    console.error('Get detail error:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch prediction details');
  }
}

/**
 * Mark prediction as reviewed.
 * @param {number|string} id - Prediction ID
 * @param {string} reviewedBy - Reviewer name/ID
 * @param {string} reviewNotes - Review notes
 * @returns {Promise<Object>} Updated prediction
 */
export async function markPredictionReviewed(id, reviewedBy = '', reviewNotes = '') {
  try {
    const response = await djangoClient.post(`/api/v1/history/${id}/mark_reviewed/`, {
      reviewed_by: reviewedBy,
      review_notes: reviewNotes,
    });
    return response.data;
  } catch (error) {
    console.error('Mark reviewed error:', error);
    throw new Error(error.response?.data?.error || 'Failed to mark prediction as reviewed');
  }
}

/**
 * Get prediction statistics.
 * @returns {Promise<Object>} Statistics data
 */
export async function getPredictionStatistics() {
  try {
    const response = await djangoClient.get('/api/v1/history/statistics/');
    return response.data;
  } catch (error) {
    console.error('Get statistics error:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch statistics');
  }
}

/**
 * Health check for services.
 * @returns {Promise<Object>} Health status
 */
export async function checkHealth() {
  try {
    const djangoHealth = await djangoClient.get('/api/v1/health/');
    
    return {
      djangoApi: djangoHealth.data,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Health check error:', error);
    return {
      error: 'Health check failed',
      timestamp: new Date().toISOString(),
    };
  }
}

export default {
  imageToFloatArray,
  predictImage,
  savePrediction,
  getPredictionHistory,
  getPredictionDetail,
  markPredictionReviewed,
  getPredictionStatistics,
  checkHealth,
};
