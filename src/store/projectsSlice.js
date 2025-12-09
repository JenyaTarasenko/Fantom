// store/projectsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Base URL из .env
const API_URL = import.meta.env.VITE_API_URL;

// Async thunk для загрузки всех проектов
export const fetchProjects = createAsyncThunk(
    "projects/fetchProjects",
    async () => {
        const response = await fetch(`${API_URL}project/`);
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
    }
);

const projectsSlice = createSlice({
    name: "projects",
    initialState: {
        data: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProjects.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProjects.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchProjects.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default projectsSlice.reducer;
