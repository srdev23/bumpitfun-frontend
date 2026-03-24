//third - party
import { Chance } from 'chance';
// Reducer - state management
import { dispatch as dispatchStore } from '../store';
import { LOGIN, LOGOUT } from "../store/reducers/action";
import authReducer from '../store/reducers/auth';
import { useNavigate } from 'react-router-dom';

import instance from "../utils/axios";
import { AuthProps, JWTContextType } from "../types";
import { createContext, useEffect, useReducer } from 'react';
import { getUserData } from '../store/reducers/userInfo';
import useNotification from '../hooks/useNotification';


import verifyToken from './verifyToken';
import axios from 'axios';

const chance = new Chance();

// constant
const initialState: AuthProps = {
    isLoggedIn: false,
    isInitialized: false,
    user: null
};

const setSession = (token?: string | null) => {
    if (token) {
        localStorage.setItem('token', token);
        instance.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        localStorage.removeItem('token');
        delete instance.defaults.headers.common.Authorization;
    }
}

// ==============================|| JWT CONTEXT & PROVIDER ||============================== //

const JWTContext = createContext<JWTContextType | null>(null);

export const JWTProvider = ({ children }: { children: React.ReactElement }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);
    const navigate = useNavigate();
    const { showNotification } = useNotification();

    useEffect(() => {
        const init = async () => {
            try {
                const token = window.localStorage.getItem('token');
                if (await verifyToken(token || '')) {
                    setSession(token);

                    dispatchStore(getUserData());
                    dispatch({
                        type: LOGIN,
                        payload: {
                            isLoggedIn: true,
                        }
                    });
                } else {
                    dispatch({
                        type: LOGOUT
                    });
                }
            } catch (err) {
                console.error(err);
                dispatch({
                    type: LOGOUT
                });
            }
        };

        init();
    }, [dispatch]);

    const login = async (username: string, password: string, isRemember: boolean) => {

        try {
            const response = await instance.post('/auth/login', { username, password, isRemember });
            if (response.status === 200) {
                const { token } = response.data;
                setSession(token);
                ///
                dispatch({
                    type: LOGIN,
                    payload: {
                        isLoggedIn: true,
                    }
                });
                await dispatchStore(getUserData());
                showNotification("User logged in successfully", "success");
                ///
                navigate('/token');
            } else if (response.status === 201 && response.data.success === false) {
                // navigate('/verify')
                console.log('Unverified User');
            }
        } catch (error: unknown) {
            if (error instanceof Error) {
                const response = Number(error.message.slice(-3));
                if (response === 404) {
                    console.log("User not found");
                    showNotification("User not found", "error");
                } else if (response === 401) {
                    console.log("Password invalid");
                    showNotification("Password invalid", "error");
                } else {
                    console.log("Network error");
                    showNotification("Network error", "error");
                }
            }
        }

    };
    const register = async (email: string, password: string, username: string) => {
        const id = chance.bb_pin();
        try {
            const response = await instance.post('/auth/register', {
                id,
                email,
                password,
                username,
            });
            showNotification("Registered successfully", 'success');
            let users = response.data;
            console.log(users);

            window.localStorage.setItem('users', username);
            window.localStorage.setItem('email', email);
            // window.localStorage.setItem('token', users.token);
            // window.location.href = '/verify';
            navigate('/signin');
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const response = Number(error.message.slice(-3));
                if (response === 403) {
                    showNotification(error.response?.data.msg, "error");
                }
            }
        }
    };

    const logout = () => {
        setSession(null);
        dispatch({ type: LOGOUT });
    };

    return <JWTContext.Provider value={{ ...state, login, logout, register }}>{children}</JWTContext.Provider>;
}

export default JWTContext;
