import styles from "./FoodDetail.module.css";
export default function ItemList ({ingredients, measures}) {
    return (
    <div>
            <div className={styles.ingredients}>
          <div className={styles.ingredient}>
            <h3> Ingredient</h3>
            <ol className={styles.ingredientlist}>
              {ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ol>
          </div>
          <div className={styles.quantity}>
            <h3> Quantity </h3>
            <ul className={styles.measurelist}>
              {measures.map((measure, index) => (
                <li key={index}>{measure}</li>
              ))}
            </ul>
          </div>
        </div>
    </div>
    );
}