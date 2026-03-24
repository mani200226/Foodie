import { useEffect, useState } from "react";
import DishCard from "./DishCard";
import "./index.css";

const API_URL =
  "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/5ba7588b-5c53-4aef-a473-b5eaf2e6dca4_food.json";

const FeaturedDishes = () => {
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        setDishes(data);
      } catch (error) {
        console.error("Error fetching dishes:", error);
      }
    };

    fetchDishes();
  }, []);

  return (
    <section className="featured" id="menu">
      <h2 className="section-title">Popular Dishes</h2>

      <div className="scroll-container">
        {dishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedDishes;