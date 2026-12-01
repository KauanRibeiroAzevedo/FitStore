function Content() {
    return (
        <main className="home">
            <section className="hero">
                <div className="hero-content">
                    <h2>BUILD YOUR<br />BEST SELF.</h2>

                    <p>
                        Everything you need to reach your fitness goals.
                        Discover quality gym equipment for your home and training.
                    </p>

                    <a href="/products" className="shop-button">
                        Explore Products
                    </a>
                </div>
            </section>

            <section className="home-info">
                <h2>Welcome to FitStore</h2>

                <p>
                    Your one-stop shop for fitness and gym equipment.
                    Whether you're building a home gym or improving your training,
                    we have the equipment to help you.
                </p>
            </section>
        </main>
    );
}

export default Content;