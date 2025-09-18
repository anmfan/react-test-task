import {configureStore} from '@reduxjs/toolkit';
import {type TypedUseSelectorHook, useDispatch, useSelector} from "react-redux";
import axios, {type AxiosInstance} from "axios";

const createApi = (): AxiosInstance => {
    return axios.create({
        baseURL: "",
        timeout: 5000,
        withCredentials: true,
    })
}

export const api = createApi();

export const store = configureStore({
    reducer: {},
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            thunk: { extraArgument: api },
        }),
});

export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook = useSelector