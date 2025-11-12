import express from 'express';
import {
listProducts,
getProduct,
createProduct,
updateProduct,
deleteProduct,
} from '../controllers/productController.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.js';


const router = express.Router();


router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', authenticate, authorizeAdmin, createProduct);
router.put('/:id', authenticate, authorizeAdmin, updateProduct);
router.delete('/:id', authenticate, authorizeAdmin, deleteProduct);


export default router;