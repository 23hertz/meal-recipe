const baseURL = "https://www.themealdb.com/api/json/v1/1/";

const getMeals = async (parameter:string) => {
  try {
    const response = await fetch(`${baseURL}/${parameter}`);
    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

export default getMeals;
