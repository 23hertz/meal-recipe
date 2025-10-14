// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";

// interface Meal {
//   idMeal: string;
//   strMeal: string;
//   strMealThumb: string;
//   strCategory: string;
//   strArea: string;
//   strInstructions: string;
// }

// const MealPage = () => {
//   const { id } = useParams();
//   const [meal, setMeal] = useState<Meal | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchMeal = async () => {
//       try {
//         const res = await fetch(
//           `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
//         );
//         if (!res.ok) throw new Error("Failed to fetch meal details");

//         const data = await res.json();
//         setMeal(data.meals?.[0]);
//       } catch (err) {
//         console.error("❌ Error fetching meal:", err);
//         setError("Could not load meal details.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) fetchMeal();
//   }, [id]);

//   if (loading)
//     return (
//       <div className="text-center mt-10 text-lg text-yellow-600">
//         🍽️ Loading meal details...
//       </div>
//     );

//   if (error)
//     return (
//       <div className="text-center text-red-500 mt-10">
//         {error} Please try again later.
//       </div>
//     );

//   if (!meal)
//     return (
//       <div className="text-center text-gray-500 mt-10">
//         No meal found for this ID.
//       </div>
//     );

//   return (
//     <div className="max-w-[1380px] w-[100%] mx-auto p-6 bg-white shadow-lg rounded-lg mt-6 flex flex-row align-between gap-8">
//       <div className="max-w-[647px] w-[50%]">
//         <div>
//           <img
//             src={meal.strMealThumb}
//             alt={meal.strMeal}
//             className="rounded-xl mb-4 w-full object-cover"
//           />
//         </div>
//         <div>
//           <img src="" alt="one" />
//           <img src="" alt="two" />
//           <img src="" alt="three" />
//           <img src="" alt="four" />
//         </div>
//       </div>
//       <div className="w-[50%]">
//         {" "}
//         <h1 className="text-3xl font-bold mb-4 text-center">{meal.strMeal}</h1>
//         <p className="text-gray-600 text-center mb-2">
//           <strong>Category:</strong> {meal.strCategory} • {meal.strArea}
//         </p>
//         <p className="mt-4 leading-relaxed text-gray-700 whitespace-pre-line">
//           {meal.strInstructions}
//         </p>
//         <div className="text-center mt-6">
//           <a
//             href="/"
//             className="inline-block px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
//           >
//             ← Back to Menu
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MealPage;

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
}

const MealPage = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        if (!res.ok) throw new Error("Failed to fetch meal details");

        const data = await res.json();
        setMeal(data.meals?.[0]);
      } catch (err) {
        console.error("❌ Error fetching meal:", err);
        setError("Could not load meal details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchMeal();
  }, [id]);

  if (loading)
    return (
      <div className="text-center mt-10 text-lg text-yellow-600">
        🍽️ Loading meal details...
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-500 mt-10">
        {error} Please try again later.
      </div>
    );

  if (!meal)
    return (
      <div className="text-center text-gray-500 mt-10">
        No meal found for this ID.
      </div>
    );

  return (
    <div className="max-w-[1380px] w-[100%] mx-auto p-6 bg-white shadow-lg rounded-lg mt-6 flex flex-col md:flex-row gap-8">
      {/* LEFT SIDE - Main Image + Thumbnails */}
      <div className="md:w-1/2 flex flex-row items-center">
        {/* Example thumbnail placeholders */}
        <div className="flex flex-col">
          {[1, 2, 3, 4].map((num) => (
            <img
              key={num}
              src={meal.strMealThumb}
              alt={`thumbnail-${num}`}
              className="rounded-xl object-cover w-[132px] h-[129px] p-2 hover:opacity-80 transition"
            />
          ))}
        </div>

        <div className="w-[491px] h-[591px]">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="rounded-xl mb-4 w-[491px] h-[591px] object-cover shadow-md"
          />
        </div>
      </div>

      {/* RIGHT SIDE - Details */}
      <div className="md:w-1/2 flex flex-col justify-between">
        <div>
          
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4 text-center md:text-left">
            {meal.strMeal}
          </h1>
          <p className="text-gray-600 mb-2 text-center md:text-left">
            <strong>Category:</strong> {meal.strCategory} • {meal.strArea}
          </p>
          <p className="mt-4 leading-relaxed text-gray-700 whitespace-pre-line">
            {meal.strInstructions}
          </p>
        </div>

        <div className="text-center mt-6 md:text-left">
          <a
            href="/"
            className="inline-block px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
          >
            ← Back to Menu
          </a>
        </div>
      </div>
    </div>
  );
};

export default MealPage;
