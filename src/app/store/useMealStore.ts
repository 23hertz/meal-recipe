import { create } from "zustand";
import axios from "axios";

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

interface MealStore {
  meals: Meal[];
  loading: boolean;
  error: string | null;
  fetchMeals: () => Promise<void>; // action to fetch data
}

const useMealStore = create<MealStore>((set) => ({
  meals: [],
  loading: false,
  error: null,

  fetchMeals: async () => {
    try {
      set({ loading: true, error: null });

      // fetch 6 different random meals
      const requests = Array.from({ length: 120 }, () =>
        axios.get<{ meals: Meal[] }>(
          "https://www.themealdb.com/api/json/v1/1/random.php"
        )
      );
      const responses = await Promise.all(requests);
      const allMeals = responses.flatMap((res) => res.data.meals);

      // Remove duplicates by ID
      const uniqueMeals = Array.from(
        new Map(allMeals.map((meal) => [meal.idMeal, meal])).values()
      );

      set({ meals: uniqueMeals.slice(0, 120), loading: false });
    } catch (err) {
      console.error("❌ Error fetching meals:", err);
      set({
        error: "Failed to load meals. Please try again later.",
        loading: false,
      });
    }
  },
}));

export default useMealStore;
