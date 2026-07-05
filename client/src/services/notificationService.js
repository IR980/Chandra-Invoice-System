import API from "./api";

export const getNotifications = () => API.get("/notifications");
export const markAllAsRead = () => API.put("/notifications/mark-all-read");
export const markAsRead = (id) => API.put(`/notifications/${id}`);

