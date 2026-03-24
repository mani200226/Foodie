import "./index.css";

const Chef = () => {
  return (
    <section className="chef" id="about">
      <div className="chef-container">

        <div className="chef-image">
          <img
            src="https://images.unsplash.com/photo-1600891964092-4316c288032e"
            alt="Chef"
          />
        </div>

        <div className="chef-content">
          <h2>Meet Our Master Chef</h2>

          <p className="chef-name">Chef Antonio</p>

          <p className="chef-desc">
            With over 15 years of culinary experience, Chef Antonio brings
            passion and creativity to every dish. Trained in world-class kitchens,
            he specializes in blending traditional flavors with modern techniques
            to deliver an unforgettable dining experience.
          </p>

          <p className="chef-extra">
            Our team is dedicated to using fresh, high-quality ingredients to
            craft dishes that delight every customer.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Chef;