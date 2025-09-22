import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const getProjects = () => API.get('/projects');
export const addProject = (project) => API.post('/projects', project);
export const addData = (id, data) => API.post(`/projects/${id}/data`, data);
export const issueCredits = (id, credits) => API.post(`/projects/${id}/issueCredits`, { credits });
