import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const Recipe = () => {
  const [data, setData] = useState(null);
  const { meal } = useParams();  

  useEffect(() => {
    const fetchRecipe = async () => {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal}`
      );
      const json = await res.json();

      setData(json.meals ? json.meals[0] : null);
    };

    fetchRecipe();
  }, [meal]);

  if (!data) return <h2>Recipe Not Found</h2>; 

  return (
    <div className="msg">
      <img src={data.strMealThumb} alt={data.strMeal} />

      <div className="info">
        <h1>Recipe Details</h1>
        <button>{data.strMeal}</button>

        <h3>Instructions:</h3>
        <p>{data.strInstructions}</p>
      </div>
    </div>
  );
};

export default Recipe;
