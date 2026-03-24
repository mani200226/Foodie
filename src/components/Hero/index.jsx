import "./index.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        
        <div className="hero-text">
          <h1>
            Experience Delicious <span>Food</span> Like Never Before
          </h1>
          
          <p>
            Discover a variety of mouth-watering dishes crafted with passion.
            Enjoy a luxurious dining experience with the finest ingredients.
          </p>

          <button className="hero-btn">Explore Menu</button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="Delicious Food"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;