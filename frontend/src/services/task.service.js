import api from "./api";

export const getTasks = (projectId) => api.get(`/tasks/${projectId}`);

export const createTask = (data) => api.post("/tasks", data);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);
