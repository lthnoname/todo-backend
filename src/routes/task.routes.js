import express from 'express';
import path from 'path';
import multer from 'multer';
import { protect } from '../middlewares/auth.middleware.js';
import {
  getTasks, getTask, createTask, updateTask, deleteTask,
  addComment, uploadAttachment
} from '../controllers/task.controller.js';

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });
const router = express.Router();

router.use(protect);
router.get('/', getTasks);
router.post('/', createTask);
router.get('/:id', getTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/:id/comments', addComment);
router.post('/:id/attachments', upload.single('file'), uploadAttachment);

export default router;