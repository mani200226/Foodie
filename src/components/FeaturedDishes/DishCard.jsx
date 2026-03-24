const DishCard = ({ dish }) => {
  return (
    <div className="dish-card">
      <img src={dish.image_url} alt={dish.name} />
      <h3>{dish.name}</h3>
      <p>₹ {dish.price}</p>
    </div>
  );
};

export default DishCard;