import { useEffect, useState } from "react";
import styles from "./FoodDetail.module.css";
import ItemList from "./ItemList.jsx";
export default function FoodDetail({ foodId }) {
  {
    /*
    const [isloading,setisloading]=usestate(true)
     */
  }
  const [food, setfood] = useState({});

  const ingredients = Object.entries(food)
    .filter(
      ([key, value]) => key.startsWith("strIngredient") && value.trim() !== "",
    )
    .map(([key, value]) => value);
  const measures = Object.entries(food)
    .filter(
      ([key, value]) => key.startsWith("strMeasure") && value.trim() !== "",
    )
    .map(([key, value]) => value);
  const instructions = food.strInstructions
    ? food.strInstructions.split(/\r?\n/).filter((step) => step.trim() !== "")
    : [];
  const URL = `https://www.themealdb.com/api/json/v1/1/lookup.php`; //https://api.spoonacular.com/recipes/${foodId}/information
  // const API_KEY = "cd3f3fbf056b4bbaa1ca95c0401e1d3c";

  useEffect(() => {
    async function fetchfood() {
      const res = await fetch(`${URL}?i=${foodId}`); //?apiKey=${API_KEY}
      const data = await res.json();
      console.log(data);
      setfood(data.meals[0]);
      {
        /*setisloading(false) */
      }
    }
    fetchfood();
  }, [foodId]);
  return (
    <div>
      <div className={styles.recipecard}>
        <h1 className={styles.recipename}> {food.strMeal}</h1>
        <img className={styles.foodimage} src={food.strMealThumb} />
        <div>
          {/*  
  making this as a comment because im not on sponacular
  <span>
    <strong> 🕐 {food.readyinminutes} minutes</strong>
    </span>
    <span>
    <strong> Serves {food.servings}</strong>
    </span>
      <span>
{food.vegeterian ? "vegetarian": "non-vegetarian"}
      </span>
      <span>
      {food.vegan ? "vegan" : "non-vegan"}
      </span>
      */}
        </div>
        {/*  <div>
       $ <span>
          {food.priceperserving /100}
        </span>
        </div> */}
        <div className={styles.recipedetails}>
          <div>
            <ol>
              <li>
                <strong> Date Added </strong>
              </li>
              <li>
                {" "}
                <strong> Area Eaten </strong>{" "}
              </li>
              <li>
                {" "}
                <strong> Area of Origin </strong>{" "}
              </li>
              <li>
                {" "}
                <strong> category </strong>{" "}
              </li>
              <li>
                {" "}
                <strong> Video </strong>{" "}
              </li>
            </ol>
          </div>
          <div>
            <ul>
              <li>
                {" "}
                <span>{food.dateModified}</span>{" "}
              </li>
              <li>
                {" "}
                <span> {food.strArea} </span>{" "}
              </li>
              <li>
                {" "}
                <span> {food.strCountry} </span>{" "}
              </li>
              <li>
                {" "}
                <span> {food.strCategory} </span>{" "}
              </li>
              <li>
                {" "}
                <span>
                  <a href={food.strYoutube}> Watch On Youtube </a>{" "}
                </span>{" "}
              </li>
            </ul>
          </div>
        </div>

        <ItemList ingredients={ingredients} measures={measures} />

        {/* 
          <div>
          <h2> Ingredients </h2>
         <ItemList food={food} isloading ={isloading} />
          </div>
          */}

        <div className={styles.instructions}>
          <h2> Instructions </h2>
          <ol>
            {instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {/*
      <div>
    <h2> Instructions </h2>
    {isloading? <p>Loading .....</p> : food.analyzedInstructions[0].steps.map((step)=>(<li> {step.step} </li>))}
      </div>
      */}
    </div>
  );
}
