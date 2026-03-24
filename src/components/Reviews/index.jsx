import "./index.css";

const reviewsData = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    review: "Amazing food and great ambiance! Highly recommended for family dinners."
  },
  {
    id: 2,
    name: "Priya Verma",
    rating: 4,
    review: "Loved the taste and service. The desserts were absolutely delicious!"
  },
  {
    id: 3,
    name: "Arjun Reddy",
    rating: 5,
    review: "Best dining experience I’ve had in a long time. Will visit again!"
  }
];

const Reviews = () => {
  return (
    <section className="reviews" id="reviews">
      <h2 className="reviews-title">What Our Customers Say</h2>

      <div className="reviews-container">
        {reviewsData.map((item) => (
          <div key={item.id} className="review-card">
            
            <h3>{item.name}</h3>

            <div className="stars">
              {"★".repeat(item.rating)}
              {"☆".repeat(5 - item.rating)}
            </div>

            <p>{item.review}</p>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;