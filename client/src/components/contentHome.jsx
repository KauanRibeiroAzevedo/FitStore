
function ContentHome() {
    return (
        <main className="home">
            <section className="hero">
                <div className="hero-content">
                    <h2>BUILD YOUR<br />BEST SELF.</h2>
                    <p>Everything you need to reach your fitness goals. Discover quality gym equipment for your home and training.</p>
                    <a href="/products" className="shop-button">Explore Products</a>
                </div>
            </section>

            <section className="home-info">
                <h2>Welcome to FitStore</h2>
                <p>Your one-stop shop for fitness and gym equipment. Whether you're building a home gym or improving your training, we have the equipment to help you.</p>
            </section>

            <section className="why-fitstore">
                <h2>Why Choose FitStore?</h2>

                <div className="features">
                    <div className="feature-card">
                        <div className="feature-icon">✓</div>
                        <h3>Quality Equipment</h3>
                        <p>Reliable fitness equipment for your training.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🏋</div>
                        <h3>Home Gym Essentials</h3>
                        <p>Everything you need to build your home gym.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">▱</div>
                        <h3>Different Categories</h3>
                        <p>Explore weights, accessories and more.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default ContentHome;
