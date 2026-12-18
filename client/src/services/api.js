
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getIncidents = () => API.get("/incidents");

export const createIncident = (data) =>
  API.post("/incidents", data);

export const updateIncident = (id, data) =>
  API.put(`/incidents/${id}`, data);

export const deleteIncident = (id) =>
  API.delete(`/incidents/${id}`);

export default API;
