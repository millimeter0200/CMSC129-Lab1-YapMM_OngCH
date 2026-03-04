import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

export const getTasks = () => {
  return axios.get(API_URL);
};

export const createTask = (task) => {
  return axios.post(API_URL, task);
};

export const updateTask = (id, task) => {
  return axios.put(`${API_URL}/${id}`, task);
};

export const softDeleteTask = (id) => {
  return axios.patch(`${API_URL}/soft-delete/${id}`);
};

export const hardDeleteTask = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

export const restoreTask = (id) => {
  return axios.patch(`${API_URL}/restore/${id}`);
};