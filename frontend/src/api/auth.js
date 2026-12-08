import { apiRequest } from "./client.js";

export function register(data) {
    return apiRequest("/UserManager/register", {method: "POST", body: data});
}

export function login(data) {
    return apiRequest("/UserManager/login", { method: "POST", body: data});
}

export function getMe() {
    return apiRequest("/UserManager/me");
}

export function logout() {
    return apiRequest("/UserManager/logout", {method: "POST"});
}