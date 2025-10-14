"use client";
import Link from "next/link";
import { useEffect } from "react";
import useMealStore from "../store/useMealStore";
import Pagination from "./Pagination";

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  if (loading) {
    return (
      <div className="w-[80%] mx-auto grid md:grid-cols-3 gap-4 p-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-3 animate-pulse"
          >
            <div className="w-full h-48 bg-gray-300 rounded-lg mb-3"></div>
            <div className="h-4 bg-gray-300 rounded w-1/3 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-2/3 mb-1"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
        ))}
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
        {meals.map((meal, index) => (
          <Link
            key={`${meal.idMeal}-${index}`}
            href={`/meal/${meal.idMeal}`}
            className="bg-white p-3 rounded-lg shadow-md hover:scale-105 transition-transform block"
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
          </Link>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
};
export default MenuList;
