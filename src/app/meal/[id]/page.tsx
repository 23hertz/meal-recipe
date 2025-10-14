import axios from "axios";

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
}

interface MealPageProps {
  params: { id: string };
}

const MealPage = async ({ params }: MealPageProps) => {
  const { id } = params;

  const res = await axios.get(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  const meal: Meal = res.data.meals[0];

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{meal.strMeal}</h1>
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="rounded-xl mb-4"
      />
      <p className="text-gray-600">
        <strong>Category:</strong> {meal.strCategory} • {meal.strArea}
      </p>
      <p className="mt-4 leading-relaxed text-gray-700">
        {meal.strInstructions}
      </p>
    </div>
  );
};

export default MealPage;
