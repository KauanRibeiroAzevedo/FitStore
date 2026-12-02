
import axios from "axios";

function Products(props) {

    const DeleteProduct = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            axios.delete('http://localhost:4000/api/product/' + id)
                .then(() => {
                    alert("Product deleted successfully!");
                    props.Reload();
                })
                .catch((error) => {
                    console.error("Error deleting product:", error);
                });
        }
    };

    return (
        <div className="products-page">
            <h2>Our Products</h2>
            <p>Explore our fitness and gym equipment.</p>

            <div className="product-list">
                {props.myProducts && props.myProducts.map((product) => (
                    <div className="product-card" key={product._id}>

                        {product.image && (
                            <img src={product.image} alt={product.name} />
                        )}

                        <h3>{product.name}</h3>
                        <p><strong>Category:</strong> {product.category}</p>
                        <p><strong>Brand:</strong> {product.brand}</p>
                        <p><strong>Price:</strong> €{product.price}</p>
                        <p><strong>Stock:</strong> {product.stock}</p>
                        <p>{product.description}</p>

                        <button onClick={() => DeleteProduct(product._id)}>
                            Delete Product
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;
