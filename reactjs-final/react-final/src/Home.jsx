import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home-inner">
        
        {/* LEFT CONTENT */}
        <div className="home-text">
          <h1>
            Get Fresh Veggies <br /> in a Snap!
          </h1>

          <p className="home-desc">
            Get the best quality and most delicious grocery food in the world.
            Fresh grocery delivered every day to your family.
          </p>

          <button className="explore-button">
            Order Now
          </button>

          <div className="features">
            <span>Pick your fresh veggies</span>
            <span>We will pack carefully</span>
            <span>We deliver to your doorstep</span>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="home-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e"
            alt="Fresh vegetables"
          />
        </div>

      </div>
    </section>
  );
}

export default Home;
