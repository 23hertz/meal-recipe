// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";

// interface Meal {
//   idMeal: string;
//   strMeal: string;
//   strMealThumb: string;
//   strCategory: string;
//   strArea: string;
// }

// const MenuList = () => {
//   const [meals, setMeals] = useState<Meal[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchRandomMeals = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const requests = Array.from({ length: 6 }, () =>
//           axios.get<{ meals: Meal[] }>(
//             "https://www.themealdb.com/api/json/v1/1/random.php"
//           )
//         );

//         const responses = await Promise.all(requests);
//         const allMeals = responses.flatMap((res) => res.data.meals);
//         setMeals(allMeals);
//         // const response = await axios.get<{ meals: Meal[] }>(
//         //   "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
//         // );
//         // setMeals(response.data.meals || []);
//       } catch (err) {
//         console.error("❌ Error fetching meals:", err);
//         setError("Failed to load meals. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRandomMeals();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen text-lg font-semibold">
//         🍗 Loading meals...
//       </div>
//     );
//   }

//   if (error) {
//     return <div className="text-red-500 text-center mt-10">{error}</div>;
//   }

//   return (
//     return (
//     <div className="bg-yellow-400 w-[80%] mx-auto p-6 rounded-xl shadow-lg">
//       <h1 className="text-2xl font-bold mb-4 text-center">🍴 Random Menu</h1>
//       <div className="grid md:grid-cols-3 gap-4">
//         {meals.map((meal) => (
//           <div
//             key={meal.idMeal}
//             className="bg-white p-3 rounded-lg shadow-md hover:scale-105 transition-transform"
//           >
//             <img
//               src={meal.strMealThumb}
//               alt={meal.strMeal}
//               className="rounded-lg w-full h-48 object-cover"
//             />
//             <h2 className="font-semibold text-lg mt-2">{meal.strMeal}</h2>
//             <p className="text-sm text-gray-500">
//               {meal.strCategory} • {meal.strArea}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
  
// };

// export default MenuList;


"use client";

import { useState, useEffect } from "react";
import axios from "axios";

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

const MenuList = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRandomMeals = async () => {
      try {
        setLoading(true);
        setError(null);

        // fetch 6 different random meals
        const requests = Array.from({ length: 100 }, () =>
          axios.get<{ meals: Meal[] }>(
            "https://www.themealdb.com/api/json/v1/1/random.php"
          )
        );
        const responses = await Promise.all(requests);
        const allMeals = responses.flatMap((res) => res.data.meals);

        setMeals(allMeals);
      } catch (err) {
        console.error("❌ Error fetching meals:", err);
        setError("Failed to load meals. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRandomMeals();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-lg font-semibold">
        🍽️ Loading random meals...
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }

  return (
    <div className="bg-yellow-400 w-[80%] mx-auto p-6 rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">🍴 Random Menu</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-white p-3 rounded-lg shadow-md hover:scale-105 transition-transform"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="rounded-lg w-full h-48 object-cover"
            />
            <h2 className="font-semibold text-lg mt-2">{meal.strMeal}</h2>
            <p className="text-sm text-gray-500">
              {meal.strCategory} • {meal.strArea}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuList;
