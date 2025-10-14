// import { create } from "zustand";
// import axios from "axios";

// interface Meal {
//   idMeal: string;
//   strMeal: string;
//   strMealThumb: string;
//   strCategory: string;
//   strArea: string;
//   price?: number;
// }

// interface MealStore {
//   meals: Meal[];
//   loading: boolean;
//   error: string | null;
//   currentPage: number;
//   totalPages: number;
//   fetchMeals: (page?: number) => Promise<void>; // action to fetch data
//   setPage: (page: number) => void;
// }

// const MEALS_PER_PAGE = 9;

// const useMealStore = create<MealStore>((set, get) => ({
//   meals: [],
//   loading: false,
//   error: null,
//   currentPage: 1,
//   totalPages: 3,

//   fetchMeals: async (page = 1) => {
//     set({ loading: true, error: null });
//     try {
//       // fetch 6 different random meals
//       const mealPromises = Array.from({ length: MEALS_PER_PAGE }, () =>
//         axios.get("https://www.themealdb.com/api/json/v1/1/random.php")
//       );
//       const responses = await Promise.all(mealPromises);
//       const allMeals = responses.map((res) => ({
//         ...res.data.meals[0],
//         price: generateRandomPrice(),
//       }));

//       set({ meals: allMeals, loading: false, currentPage: page });
//     } catch (err) {
//       console.error("❌ Error fetching meals:", err);
//       set({
//         error: "Failed to load meals. Please try again later.",
//         loading: false,
//       });
//     }
//   },
//   setPage: (page) => {
//     const { fetchMeals } = get();
//     fetchMeals(page);
//   },
// }));

// function generateRandomPrice(): number {
//   const min = 3000;
//   const max = 12000;
//   const step = 100;
//   return Math.floor(Math.random() * ((max - min) / step + 1)) * step + min;
// }

// export default useMealStore;

import { create } from "zustand";
import axios from "axios";

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  price?: number;
}

interface MealAPIResponse {
  meals: Meal[];
}

interface MealStore {
  meals: Meal[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  fetchMeals: (page?: number) => Promise<void>;
  setPage: (page: number) => void;
}

const MEALS_PER_PAGE = 9;

const useMealStore = create<MealStore>((set, get) => ({
  meals: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 3,

  fetchMeals: async (page = 1) => {
    set({ loading: true, error: null });

    try {
      const mealPromises = Array.from({ length: MEALS_PER_PAGE }, () =>
        axios.get<MealAPIResponse>(
          "https://www.themealdb.com/api/json/v1/1/random.php"
        )
      );

      const responses = await Promise.all(mealPromises);

      const allMeals = responses.map((res) => ({
        ...res.data.meals[0],
        price: generateRandomPrice(),
      }));

      set({ meals: allMeals, loading: false, currentPage: page });
    } catch (err) {
      console.error("❌ Error fetching meals:", err);
      set({
        error: "Failed to load meals. Please try again later.",
        loading: false,
      });
    }
  },

  setPage: (page) => {
    const { currentPage, fetchMeals } = get();
    if (page !== currentPage) fetchMeals(page);
  },
}));

function generateRandomPrice(): number {
  const min = 3000;
  const max = 12000;
  const step = 100;
  return Math.floor(Math.random() * ((max - min) / step + 1)) * step + min;
}

export default useMealStore;
