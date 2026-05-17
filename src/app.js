import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { errorHandler } from './middlewares/error.middleware.js';
import routes from './routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Đảm bảo thư mục uploads tồn tại
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

app.use(cors({origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// Debug: Log tất cả requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Phục vụ file upload tĩnh
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api', routes);

// Catch 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route không tìm thấy' });
});

// Error handler (phải đặt cuối cùng)
app.use(errorHandler);

export default app;