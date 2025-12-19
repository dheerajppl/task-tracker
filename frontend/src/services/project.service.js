import api from "./api";

export const getProjects = () => api.get("/project");
export const getProjectById = (id) => api.get(`/project/${id}`);
export const createProject = (data) => api.post("/project", data);
export const deleteProject = (id) => api.delete(`/project/${id}`);
