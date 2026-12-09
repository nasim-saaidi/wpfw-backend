import { apiRequest } from "./client.js";

export function getBlogs(signal) {
    return apiRequest("/blogs", { signal });
};

export function getBlog(id, signal) {
    return apiRequest(`/blogs/${id}`, { signal});
}

export function createBlog(blog) {
    return apiRequest("/blogs", {
        method: "POST",
        body: blog
    });
}

export function updateBlog(id, blog) {
    return apiRequest(`/blogs/${id}`, {
        method: "PUT",
        body: blog
    });
}

export function deleteBlog(id) {
    return apiRequest(`/blogs/${id}`, { method: "DELETE"});
    
}