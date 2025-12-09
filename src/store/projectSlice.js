import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Забираем значение из .env
const API_URL = import.meta.env.VITE_API_URL;

// Async thunk для загрузки проекта по slug
export const fetchProject = createAsyncThunk(
    "project/fetchProject",
    async (slug) => {
        const response = await fetch(`${API_URL}project/${slug}`);
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
    }
);

const projectSlice = createSlice({
    name: "project",
    initialState: {
        data: null,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProject.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProject.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchProject.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default projectSlice.reducer;
