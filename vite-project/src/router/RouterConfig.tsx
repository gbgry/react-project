import { createBrowserRouter } from "react-router-dom";
import LoginForm from "../features/auth/components/LoginForm";

export const router = createBrowserRouter([
    {path: "/", element:<LoginForm/>},
    
])