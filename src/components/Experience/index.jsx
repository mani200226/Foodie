import "./index.css";

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">

        <div className="experience-images">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
            alt="Restaurant Interior"
            className="img1"
          />
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
            alt="Dining Table"
            className="img2"
          />
        </div>

        <div className="experience-content">
          <h2>Enjoy a Memorable Dining Experience</h2>

          <p>
            Step into a world of flavors where every dish is crafted with love.
            Whether you're planning a romantic dinner or a family gathering,
            our restaurant offers the perfect ambiance and exceptional service.
          </p>

          <div className="experience-buttons">
            <button className="btn primary" id="book">
              Book a Table
            </button>
            <button className="btn secondary">Order Online</button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;