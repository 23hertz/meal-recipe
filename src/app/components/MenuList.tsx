"use client";
import Link from "next/link";
import { useEffect } from "react";
import useMealStore from "../store/useMealStore";

const MenuList = () => {
  const {
    meals,
    loading,
    error,
    currentPage,
    totalPages,
    fetchMeals,
    setPage,
  } = useMealStore();

  useEffect(() => {
    fetchMeals(currentPage);
  }, [fetchMeals, currentPage]);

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
          <Link
            key={meal.idMeal}
            href={`/meal/${meal.idMeal}`}
            className="bg-white p-3 rounded-lg shadow-md hover:scale-105 transition-transform block"
          >
            <div
              key={meal.idMeal}
              className="bg-white p-3 rounded-lg shadow-md hover:scale-105 transition-transform"
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="rounded-lg w-full h-48 object-cover"
              />
              <p className="text-green-700 font-semibold mt-1">
                ${meal.price?.toLocaleString()}
              </p>
              <h2 className="font-semibold text-lg mt-2">{meal.strMeal}</h2>
              <p className="text-sm text-gray-500">
                {meal.strCategory} • {meal.strArea}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex justify-center mt-6 gap-2">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-4 py-2 rounded-lg font-medium ${
              currentPage === i + 1
                ? "bg-white text-yellow-500 shadow-md"
                : "bg-yellow-600 text-white hover:bg-yellow-700"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuList;
