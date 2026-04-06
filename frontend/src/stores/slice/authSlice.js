import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {handleRegisterApi} from '../../services/authServices';
import {handleLoginApi} from '../../services/authServices';
import {handleLogoutApi} from '../../services/authServices';


export const registerThunk = createAsyncThunk(
    'auth/register',
    async ({ name, email, password }, { rejectWithValue }) => {
        try {
            const response = await handleRegisterApi({ name, email, password });
            return response;
        } catch (error) {
            return rejectWithValue(error.message); 
        }
    }
);

export const logingThunk = createAsyncThunk(
    'auth/login',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const response = await handleLoginApi({ email, password });
            return response;
        } catch (error) {
            return rejectWithValue(error.message); 
        }
    }
);

export const logoutThunk = createAsyncThunk(
    'auth/logout',
    async (_, { rejectWithValue }) => {
        try {
            const response = await handleLogoutApi();
            return response;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);


const initialState = {
    isLoggedIn: localStorage.getItem('token') ? true : false,
    token: localStorage.getItem('token') || null,
    isLoading: false,
    isError:null,    
};

const authSlice = createSlice({
  name: 'auth',
  initialState:initialState,
    reducers: {
        loging: (state, action) => {
            state.isLoggedIn = true;
            state.token = action.payload.token;
            localStorage.setItem('token', action.payload.token);
        },
        logout: (state) => {
            state.isLoggedIn = false;
            state.token = null;
            localStorage.removeItem('token');
        },

    },
    extraReducers: (builder) => {
        builder.addCase(registerThunk.pending, (state) => {
            state.isLoading = true;
            state.isError = null;
        });
        builder.addCase(registerThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isLoggedIn = true;
            state.token = action.payload.token;
            localStorage.setItem('token', action.payload.token);
        });
        builder.addCase(registerThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = action.payload || 'Registration failed';
        });
        builder.addCase(logingThunk.pending, (state) => {
            state.isLoading = true;
            state.isError = null;
        });
        builder.addCase(logingThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isLoggedIn = true;
            state.token = action.payload.token;
            localStorage.setItem('token', action.payload.token);
        });
        builder.addCase(logingThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = action.payload || 'Login failed';
        });
        builder.addCase(logoutThunk.pending, (state) => {
            state.isLoading = true;
            state.isError = null;
        });
        builder.addCase(logoutThunk.fulfilled, (state) => {
            state.isLoading = false;
            state.isLoggedIn = false;
            state.token = null;
            localStorage.removeItem('token');
        });
        builder.addCase(logoutThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = action.payload || 'Logout failed';
        });


    }
});
export const { loging, logout } = authSlice.actions;
export default authSlice.reducer;