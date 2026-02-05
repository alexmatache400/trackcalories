import apiClient from "./index";

export const LOGIN = (email, password) =>
    apiClient.post("/auth/local", {
        identifier: email,
        password: password,
    });

export const REGISTER_USER = (body) => apiClient.post("/auth/local/register", body);

export const GET_ME = () => apiClient.get("users/me");

export const GET_ME_ALL = async () => {
    try {
        const response = await apiClient.get("/users/me", {
            params: {
                populate: '*',
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const FORGOT_PASSWORD = (email) =>
    apiClient.post("/auth/forgot-password", { email });

export const RESET_PASSWORD = (payload) =>
    apiClient.post("/auth/change-password", payload);

export const GET_ITEMS_BY_TYPE_AND_USER = async (type, userId) => {
    try {
        const response = await apiClient.get(`/items`, {
            params: {
                filters: {
                    type: type,
                    user: userId,
                },
                populate: '*',
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const GET_ALL_ITEMS_BY_USER = async (userId) => {
    try {
        const response= await apiClient.get(`/items`, {
            params: {
                filters: {
                    user: userId,
                },
                populate: '*',
                pagination: {
                    pageSize: 100,
                },
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};


export const UPLOAD_IMAGE = (formData) =>
    apiClient.post("/upload", formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

export const CREATE_ITEM = (data) =>
    apiClient.post("/items", { data });

export const SAVE_OUTFIT = async (userId, clothes) => {
    try {
        const response = await apiClient.post(`/outfits`, {
            data: {
                user: userId,
                clothes: JSON.stringify(clothes),
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const GET_SAVED_OUTFITS = async (userId) => {
    try {
        const response = await apiClient.get(`/outfits`, {
            params: {
                filters: {
                    user: userId,
                },
                populate: '*',
                pagination: {
                    pageSize: 100,
                },
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const UPDATE_ITEM_DIRTY_STATE = (itemId, isDirty) => {
    return apiClient.put(`/items/${itemId}`, {
        data: {
            dirty: isDirty
        }
    });
};

export const DELETE_ITEM = (itemId) =>
    apiClient.delete(`/items/${itemId}`);

export const DELETE_OUTFIT = (outfitId) =>
    apiClient.delete(`/outfits/${outfitId}`);

export const UPDATE_PROFILE_PICTURE = async (id, data) => {
    try {
        const response = await apiClient.put(`/users/${id}`, data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const DO_RESET_PASSWORD = (payload) => {
    return apiClient.post("/auth/reset-password", payload);
};