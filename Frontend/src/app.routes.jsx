import {createBrowserRouter} from "react-router";
import Register from "./featues/auth/pages/Register.jsx";
import Login from "./featues/auth/pages/Login.jsx";

export const router = createBrowserRouter([
    {
        path:"/login",
        element: <Login/>
    },
    {
        path:"/register",
        element: <Register/>
    }
])