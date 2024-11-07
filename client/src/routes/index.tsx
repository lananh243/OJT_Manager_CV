import ApplyJobs from "../pages/user/ApplyJobs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import { createBrowserRouter } from "react-router-dom";
import AboutUs from "../pages/user/AboutUs";
import Contact from "../pages/user/Contact";
import ChangeInfoBusiness from "../pages/user/ChangeInfoBusiness";
import InfoBusiness from "../pages/user/InfoBusiness";
import JobList from "../pages/user/JobList";
import JobSearch from "../pages/user/JobSearch";


export const routes = createBrowserRouter([
  { path: "/home-page", element: <ApplyJobs />, children: [{}] },
  { path: "/login", element: <Login />, children: [{}] },
  { path: "/register", element: <Register />, children: [{}] },
  { path:"/aboutUs", element: <AboutUs />, children: [{}] },
  { path: "/contact", element: <Contact />, children:[{}]},
  {path: "/changeinfo",element:<ChangeInfoBusiness/>,children:[{}]},
  {path: "/inforbusiness",element:<InfoBusiness/>,children:[{}]},
  {path: "/list-job" ,element:<JobList/>,children:[{}]},
  {path: "/job-search",element:<JobSearch/>,children:[{}]}
]);