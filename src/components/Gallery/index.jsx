import "./index.css";

const galleryImages = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
  "https://images.unsplash.com/photo-1544025162-d76694265947",
  "https://images.unsplash.com/photo-1529042410759-befb1204b468",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
  "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
];

const Gallery = () => {
  return (
    <section className="gallery" id="gallery">
      <h2 className="gallery-title">Our Gallery</h2>

      <div className="gallery-grid">
        {galleryImages.map((img, index) => (
          <div key={index} className="gallery-item">
            <img src={img} alt="Food" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;