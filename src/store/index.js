import { configureStore } from "@reduxjs/toolkit";
import projectReducer from "./projectSlice";
import projectsReducer from "./projectsSlice";

export const store = configureStore({
    reducer: {
        project: projectReducer, // для отдельного проекта
        projects: projectsReducer, // для списка всех проектов
    },
});
