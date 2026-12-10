import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5225/api"
});

export const addEmployee = async (employee) => {
    const response = await api.post("/employees", employee);
    return response.data;
};