
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Create() {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const newProduct = {
            name: name,
            category: category,
            brand: brand,
            price: Number(price),
            stock: Number(stock),
            description: description,
            image: image
        };

        axios.post('http://localhost:4000/api/products', newProduct)
            .then((response) => {
                alert("Product added successfully!");
                navigate('/products');
            })
            .catch((error) => {
                console.error("Error adding product:", error);
                alert("Error adding product.");
            });
    };

    return (
        <main className="create-page">
            <div className="create-container">
                <div className="create-heading">
                    <div className="create-icon">+</div>
                    <div>
                        <h2>Add New Product</h2>
                        <p>Add a new item to the FitStore catalogue.</p>
                    </div>
                </div>

                <form className="create-form" onSubmit={handleSubmit}>
                    <div className="form-left">
                        <div className="form-group">
                            <label>Product Name *</label>
                            <input type="text" placeholder="e.g. Dumbbell Set" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label>Category *</label>
                            <input type="text" placeholder="e.g. Weights" value={category} onChange={(e) => setCategory(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label>Brand *</label>
                            <input type="text" placeholder="e.g. Nike" value={brand} onChange={(e) => setBrand(e.target.value)} required />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Price (€) *</label>
                                <input type="number" step="0.01" min="0" placeholder="0.00" value={price} onChange={(e) => setPrice(e.target.value)} required />
                            </div>

                            <div className="form-group">
                                <label>Stock *</label>
                                <input type="number" min="0" placeholder="0" value={stock} onChange={(e) => setStock(e.target.value)} required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Description *</label>
                            <textarea placeholder="Enter a short description of the product..." value={description} onChange={(e) => setDescription(e.target.value)} required />
                        </div>
                    </div>

                    <div className="form-right">
                        <div className="form-group">
                            <label>Image URL</label>
                            <input type="url" placeholder="https://example.com/image.jpg" value={image} onChange={(e) => setImage(e.target.value)} />
                        </div>

                        <label>Image Preview</label>
                        <div className="image-preview">
                            {image ? (
                                <img src={image} alt="Product preview" />
                            ) : (
                                <p>Enter an image URL to preview it here</p>
                            )}
                        </div>
                    </div>

                    <div className="form-buttons">
                        <button type="button" className="back-button" onClick={() => navigate('/products')}>
                            ← Back to Products
                        </button>

                        <button type="submit" className="add-button">
                            + Add Product
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}

export default Create;
