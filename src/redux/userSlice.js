import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = '/api-server';

export const fetchUsers = createAsyncThunk('users/fetchAll', async () => {
    const { data } = await axios.get(`${API}/users`);
    return data;
});

export const updateUser = createAsyncThunk('users/update', async ({ id, updates }) => {
    const { data } = await axios.patch(`${API}/users/${id}`, updates);
    return data;
});

export const deleteUser = createAsyncThunk('users/delete', async (id) => {
    await axios.delete(`${API}/users/${id}`);
    return id;
});

const userSlice = createSlice({
    name: 'users',
    initialState: {
        items: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(updateUser.fulfilled, (state, action) => {
                const idx = state.items.findIndex(u => u.id === action.payload.id);
                if (idx !== -1) state.items[idx] = action.payload;
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                state.items = state.items.filter(u => u.id !== action.payload);
            });
    },
});

export default userSlice.reducer;
