const API_URL =
  "https://jsonplaceholder.typicode.com/posts?_limit=24";

export const fetchCourses = async () => {
  console.log("1. BAT DAU GOI API");

  try {
    console.log("2. KIEM TRA FETCH:", typeof fetch);

    if (typeof fetch !== "function") {
      throw new Error("FETCH_NOT_AVAILABLE");
    }

    const response = await fetch(API_URL);

    console.log("3. HTTP STATUS:", response.status);
    console.log("4. RESPONSE OK:", response.ok);

    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }

    const data = await response.json();

    console.log("5. DATA TYPE:", typeof data);
    console.log("6. IS ARRAY:", Array.isArray(data));

    if (!Array.isArray(data)) {
      throw new Error("API DATA IS NOT ARRAY");
    }

    console.log("7. TOTAL COURSES:", data.length);

    return data;

  } catch (error) {
    console.log("API ERROR MESSAGE:", error.message);
    console.log("API ERROR STACK:", error.stack);

    throw error;
  }
};