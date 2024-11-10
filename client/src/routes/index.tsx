import ApplyJobs from "../pages/user/ApplyJobs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Candidate from "../pages/user/Candidate";
import CandidateDetail from "../pages/user/CandidateDetail";
import JobList from "../pages/user/JobList";
import InfoBusiness from "../pages/user/InfoBusiness";
import ChangeInfoBusiness from "../pages/user/ChangeInfoBusiness";
import JobDetail from "../pages/user/JobDetail";
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/user/Home";
import AboutUs from "../pages/user/AboutUs";
import Contact from "../pages/user/Contact";
import MangerCV from "../pages/user/MangerCV";

export const routes = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/home-page", element: <ApplyJobs />, children: [{}] },
  { path: "/login", element: <Login />, children: [{}] },
  { path: "/register", element: <Register />, children: [{}] },
  { path: "/candidate", element: <Candidate />, children: [{}] },
  { path: "/candidate-detail", element: <CandidateDetail />, children: [{}] },
  { path: "/list-job", element: <JobList />, children: [{}] },
  { path: "/changeinfo", element: <ChangeInfoBusiness />, children: [{}] },
  { path: "/inforbusiness", element: <InfoBusiness />, children: [{}] },
  { path: "/apply-job", element: <ApplyJobs />, children: [{}] },
  { path: "/job-detail/:id", element: <JobDetail /> },
  { path: '/', element: <Home/>},
  { path: '/aboutUs', element: <AboutUs/>},
  { path: '/contact', element: <Contact/>},
  { path: '/profile', element: <MangerCV/>}




]);