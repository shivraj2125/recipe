import React from 'react'
import { NavLink } from 'react-router-dom';

const Mealcards = ({ detail }) => {
  if (!detail) return <h3 style={{ 
      textAlign: "center", 
      marginTop: "50px",
      fontSize: "24px",
      fontWeight: "bold" 
    }}>
      Dish Not Found
    </h3>;

  return (
    <div className='meals'>
      {detail.map((curItem) => (
        <div className='mealImg' key={curItem.idMeal}>
          <img src={curItem.strMealThumb} />
          <p>{curItem.strMeal}</p>

          {/* Important: Route me correct ID send karo */}
          <NavLink to={`/recipe/${curItem.idMeal}`}>
            <button>Recipe</button>
          </NavLink>
        </div>
      ))}
    </div>
  );
};

export default Mealcards;
