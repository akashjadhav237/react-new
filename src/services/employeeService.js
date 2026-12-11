import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5225/api"
});

export const addEmployee = async (employee) => {
    const response = await api.post("/employees/add", employee);
    return response.data;
};

export const getEmployees = async () => {
  const response = await api.get("/employees");
  return response.data;
};

export const updateEmployee = async (id, employee) => {
  const response = await api.put(`/employees/update/${id}`, employee);
  return response.data;
};

export const getEmployeeById = async (id) => {
  const response = await api.get(`/employees/${id}`);
  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await api.delete(`/employees/delete/${id}`);
  return response.data;
};