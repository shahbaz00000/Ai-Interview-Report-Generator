import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/authSlice";
import interviewReducer from "./slice/aiSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        interview: interviewReducer
    },
});
export default store;