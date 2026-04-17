const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// conexión a MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/ecommerce')
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log(err));

// ruta de prueba
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// puerto
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

const productRoutes = require('./routes/products');

app.use('/api/products', productRoutes);

const authRoutes = require('./routes/auth');

app.use('/api/auth', authRoutes);