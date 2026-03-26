import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = '/api-server';

export const fetchProperties = createAsyncThunk('properties/fetchAll', async (params = {}) => {
    let url = `${API}/properties`;
    const queryParams = [];
    if (params.sort === 'recent') {
        queryParams.push('_sort=datePosted', '_order=desc', '_limit=4');
    } else if (params.sort === 'top') {
        queryParams.push('highlight=true');
    }
    if (params.city) queryParams.push(`city_like=${params.city}`);
    if (params.type) queryParams.push(`type=${params.type}`);
    if (params.ownerId) queryParams.push(`ownerId=${params.ownerId}`);
    if (queryParams.length) url += '?' + queryParams.join('&');
    const { data } = await axios.get(url);
    return data;
});

export const fetchPropertyById = createAsyncThunk('properties/fetchById', async (id) => {
    const { data } = await axios.get(`${API}/properties/${id}`);
    return data;
});

export const createProperty = createAsyncThunk('properties/create', async (property) => {
    const { data } = await axios.post(`${API}/properties`, property);
    return data;
});

export const updateProperty = createAsyncThunk('properties/update', async ({ id, updates }) => {
    const { data } = await axios.patch(`${API}/properties/${id}`, updates);
    return data;
});

export const deleteProperty = createAsyncThunk('properties/delete', async (id) => {
    await axios.delete(`${API}/properties/${id}`);
    return id;
});

const propertySlice = createSlice({
    name: 'properties',
    initialState: {
        items: [],
        currentProperty: null,
        status: 'idle',
        error: null,
    },
    reducers: {
        clearCurrentProperty(state) {
            state.currentProperty = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProperties.pending, (state) => { state.status = 'loading'; })
            .addCase(fetchProperties.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchProperties.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(fetchPropertyById.fulfilled, (state, action) => {
                state.currentProperty = action.payload;
            })
            .addCase(createProperty.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(updateProperty.fulfilled, (state, action) => {
                const idx = state.items.findIndex(p => p.id === action.payload.id);
                if (idx !== -1) state.items[idx] = action.payload;
            })
            .addCase(deleteProperty.fulfilled, (state, action) => {
                state.items = state.items.filter(p => p.id !== action.payload);
            });
    },
});

export const { clearCurrentProperty } = propertySlice.actions;
export default propertySlice.reducer;
