import { createBrowserRouter } from "react-router-dom";
import ApplyJobs from "../pages/user/ApplyJobs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";


export const routes = createBrowserRouter([
  { path: "/home-page", element: <ApplyJobs />, children: [{}] },
  { path: "/login", element: <Login />, children: [{}] },
  { path: "/register", element: <Register />, children: [{}] },


]);