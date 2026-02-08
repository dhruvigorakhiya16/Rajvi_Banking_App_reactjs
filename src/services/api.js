import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });
export const loginUser = (data) => API.post("/login", data);
export const setPassword = (data) => axios.post("http://localhost:5000/api/set-password", data);
export const resetPassword = (data) => API.post("/reset-password", data);
export const getDashboard = (id) => API.get(`/dashboard/${id}`);
export const getAccounts = (userId) => API.get(`/accounts/${userId}`);
export const getTransactions = (userId) => API.get(`/transactions/${userId}`);
export const getCards = (userId) => API.get(`/cards/${userId}`);
export const getPayments = (userId) => API.get(`/payments/${userId}`);
export const sendPayment = (data) => API.post("/payments", data);


