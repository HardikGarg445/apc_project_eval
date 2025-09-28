// Events CRUD API functions
export const getAllEvents = (jwt) =>
    api.get("/api/events", { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const getEventById = (id, jwt) =>
    api.get(`/api/events/${id}`, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const createEvent = (data, jwt) =>
    api.post("/api/events", data, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const updateEvent = (id, data, jwt) =>
    api.put(`/api/events/${id}`, data, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const deleteEvent = (id, jwt) =>
    api.delete(`/api/events/${id}`, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

// Cart item delete API function
export const deleteCartItem = (itemId, jwt) =>
    api.delete(`/api/cart/item/${itemId}`, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });
import axios from "axios";

export const API_URL = "http://localhost:5454";

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Restaurant CRUD API functions
export const getAllRestaurants = (jwt) =>
    api.get("/api/restaurants", { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const getRestaurantById = (id, jwt) =>
    api.get(`/api/restaurants/${id}`, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const createRestaurant = (data, jwt) =>
    api.post("/api/restaurants", data, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const updateRestaurant = (id, data, jwt) =>
    api.put(`/api/restaurants/${id}`, data, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });

export const deleteRestaurant = (id, jwt) =>
    api.delete(`/api/restaurants/${id}`, { headers: { Authorization: `Bearer ${jwt.replace(/^Bearer /, '')}` } });