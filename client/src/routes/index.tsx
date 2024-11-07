import { createBrowserRouter } from "react-router-dom";
import ApplyJobs from "../pages/user/ApplyJobs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Home from "../pages/user/Home";
import JobList from "../pages/user/JobList";


export const routes = createBrowserRouter([
  { path: "/home-page", element: <ApplyJobs />, children: [{}] },
  { path: "/login", element: <Login />, children: [{}] },
  { path: "/register", element: <Register />, children: [{}] },
  { path: "/", element: <Home />, children: [{}] },
  { path: "/jobList", element: <JobList />, children: [{}] },
]);