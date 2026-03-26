import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = '/api-server';

export const fetchAppointments = createAsyncThunk('appointments/fetchAll', async (params = {}) => {
    let url = `${API}/appointments`;
    const queryParams = [];
    if (params.userId) queryParams.push(`userId=${params.userId}`);
    if (params.ownerId) queryParams.push(`ownerId=${params.ownerId}`);
    if (queryParams.length) url += '?' + queryParams.join('&');
    const { data } = await axios.get(url);
    return data;
});

export const createAppointment = createAsyncThunk('appointments/create', async (appointment) => {
    const { data } = await axios.post(`${API}/appointments`, appointment);
    return data;
});

export const updateAppointment = createAsyncThunk('appointments/update', async ({ id, updates }) => {
    const { data } = await axios.patch(`${API}/appointments/${id}`, updates);
    return data;
});

export const deleteAppointment = createAsyncThunk('appointments/delete', async (id) => {
    await axios.delete(`${API}/appointments/${id}`);
    return id;
});

const appointmentSlice = createSlice({
    name: 'appointments',
    initialState: {
        items: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAppointments.pending, (state) => { state.status = 'loading'; })
            .addCase(fetchAppointments.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchAppointments.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(createAppointment.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(updateAppointment.fulfilled, (state, action) => {
                const idx = state.items.findIndex(a => a.id === action.payload.id);
                if (idx !== -1) state.items[idx] = action.payload;
            })
            .addCase(deleteAppointment.fulfilled, (state, action) => {
                state.items = state.items.filter(a => a.id !== action.payload);
            });
    },
});

export default appointmentSlice.reducer;
