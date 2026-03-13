import {createSlice} form "@reduxjs/toolkit";

const intialState = {
    status : false,
    userData : null, 

}

const authSlice = createSlice({
    name : "auth",
    intialState,
    reducer: {
        login: (state, action) => {
            state.status = true;
            state.userData = useActionState.payload.userData;
        }
        logout:  (state) => {
            state.status = false;
            state.userData = null;
        }
    }
})

export const {login, logout} = authSlice.actions;


export default authSlice.reducer;