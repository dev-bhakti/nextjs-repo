import { createSlice } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';

const getInitialUser = () => {
    if (typeof window === 'undefined') return null;
    const user = Cookies.get('user');
    return user ? JSON.parse(user) : null;
};

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: getInitialUser(),
        status: 'idle',
        error: null,
    },
    reducers: {
        loginSuccess(state, action) {
            state.user = action.payload;
            state.status = 'succeeded';
            Cookies.set('user', JSON.stringify(action.payload), { expires: 7 });
        },
        logout(state) {
            state.user = null;
            Cookies.remove('user');
        },
        setAuthError(state, action) {
            state.error = action.payload;
            state.status = 'failed';
        }
    },
});

export const { loginSuccess, logout, setAuthError } = authSlice.actions;
export default authSlice.reducer;
