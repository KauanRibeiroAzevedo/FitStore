const express = require('express');
const app = express();
const port = 4000;

const cors = require('cors');
app.use(cors());


app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});


const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://g00431569_db_user:MGcsEqk2KYSXq4FR@fitstorecluster.qbi2wfj.mongodb.net/FitStore?retryWrites=true&w=majority');


const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    brand: String,
    price: Number,
    stock: Number,
    description: String,
    image: String
});


const Product = mongoose.model('Product', productSchema);


app.get('/', (req, res) => {
  res.send('Hello World');
});


app.get('/api/products', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});


app.post('/api/products', async (req, res) => {
  const { name, category, brand, price, stock, description, image } = req.body;
  const newProduct = new Product({ name, category, brand, price, stock, description, image });
 await newProduct.save();
res.status(201).json({ message: 'Product created successfully', product: newProduct });
});


app.get('/api/product/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.send(product);
});


app.delete('/api/product/:id', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  res.send(product);
});


app.put('/api/product/:id', async (req, res) => {
  const { name, category, brand, price, stock, description, image } = req.body;
  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    { name, category, brand, price, stock, description, image },
    { new: true }
  );
  res.json(updatedProduct);
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});