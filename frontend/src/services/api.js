import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5001/api" });


// Budgets API
export const getBudgets = () => API.get("/budgets");  // remove userId
export const addBudget = (data) => API.post("/budgets", data);
export const deleteBudget = (id) => API.delete(`/budgets/${id}`);


export default API;


