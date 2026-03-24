import { createSlice } from "@reduxjs/toolkit";
import instance from "../../utils/axios";
import { dispatch } from "..";
import { userStateProps } from "../../types/states";

const initialState: userStateProps = {
    error: null,
    user: {
        id: 0,
        username: '', 
        wallets: [],
        tokens: [],
        credits: 0,
        verified: true,
        isRemember: false,
    },
    isLoggedIn: false,
}

const userInfo = createSlice({
    name: "me",
    initialState,
    reducers: {
        getUserInfo(state, action) {
            state.user = action.payload;
            state.isLoggedIn = true;
        },
        hasError(state, action) {
            state.error = action.payload
        },
        delWallet(state, action) {
            state.user.wallets = action.payload;
        }
    }
})


// Export the async thunk separately
export const getUserData = () => {
    return async () => {
        try {
            const token = window.localStorage.getItem('token');
            const response = await instance.post("/auth", {
                token: token
            });
            dispatch(userInfo.actions.getUserInfo(response.data.userData));
            console.log("===============> Updated new data", response.data.userData);
            //return true;
        } catch (error) {
            dispatch(userInfo.actions.hasError(error instanceof Error ? error.message : "An error occurred"));
            //return false;
        }
    };
};

export const addWalletCard = (username: string) => {
    return async (dispatch: any) => {
        try {
            await instance.post("/wallet/add", {username});
        } catch (error) {
            dispatch(userInfo.actions.hasError(error instanceof Error ? error.message : "An error occurred"));
        }
    };
};

export default userInfo.reducer;