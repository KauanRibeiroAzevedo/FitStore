function Products(props) {
    return (
        <div className="products-page">
            <h2>Our Products</h2>
            <p>Explore our fitness and gym equipment.</p>

            <div className="product-list">
                {props.myProducts && props.myProducts.map((product) => (
                    <div className="product-card" key={product._id}>
                        <h3>{product.name}</h3>
                        <p><strong>Category:</strong> {product.category}</p>
                        <p><strong>Brand:</strong> {product.brand}</p>
                        <p><strong>Price:</strong> €{product.price}</p>
                        <p><strong>Stock:</strong> {product.stock}</p>
                        <p>{product.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;