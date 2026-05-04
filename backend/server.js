const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const productRoutes = require('./routes/products');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const localUploadsDir = path.join(__dirname, 'uploads');
const volumeUploadsDir =
  process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(__dirname, 'storage', 'uploads');

if (!fs.existsSync(localUploadsDir)) {
  fs.mkdirSync(localUploadsDir, { recursive: true });
}

if (!fs.existsSync(volumeUploadsDir)) {
  fs.mkdirSync(volumeUploadsDir, { recursive: true });
}

// old images from GitHub
app.use('/uploads', express.static(localUploadsDir));

// new uploaded images from Railway volume
app.use('/uploads', express.static(volumeUploadsDir));

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send('Perfume Catalog API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Local uploads directory: ${localUploadsDir}`);
  console.log(`Volume uploads directory: ${volumeUploadsDir}`);
});