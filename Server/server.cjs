const express = require('express');
const app = express();
const port = 4000;

const cors = require('cors');
app.use(cors());

// Allow requests from other origins
app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

// Read data sent from the client
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Connect to MongoDB
const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://g00431569_db_user:MGcsEqk2KYSXq4FR@fitstorecluster.qbi2wfj.mongodb.net/FitStore?retryWrites=true&w=majority');

// Create the product schema
const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    brand: String,
    price: Number,
    stock: Number,
    description: String,
    image: String
});

// Create the Product model
const Product = mongoose.model('Product', productSchema);

// Home route
app.get('/', (req, res) => {
  res.send('Hello World');
});

// Get all products from the database
app.get('/api/products', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// Create a new product
app.post('/api/products', async (req, res) => {
  const { name, category, brand, price, stock, description, image } = req.body;
  const newProduct = new Product({ name, category, brand, price, stock, description, image });
  await newProduct.save();
  res.status(201).json({ message: 'Product created successfully', product: newProduct });
});

// Get one product by ID
app.get('/api/product/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.send(product);
});

// Delete a product
app.delete('/api/product/:id', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  res.send(product);
});

// Update a product
app.put('/api/product/:id', async (req, res) => {
  const { name, category, brand, price, stock, description, image } = req.body;
  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    { name, category, brand, price, stock, description, image },
    { new: true }
  );
  res.json(updatedProduct);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});