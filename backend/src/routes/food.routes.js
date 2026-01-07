import express from 'express';
const router = express.Router();
import foodController from '../controllers/food.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import multer from 'multer';

const upload = multer({
    storage: multer.memoryStorage(),
})

// Food Routes  
router.post('/', authMiddleware.authenticateFoodPartner, upload.single("video"), foodController.createFood);

router.get('/',authMiddleware.authenticateUser, foodController.getFoodItems);

export default router;