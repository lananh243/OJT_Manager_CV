import ApplyJobs from "../pages/user/ApplyJobs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Candidate from "../pages/user/Candidate";
import JobList from "../pages/user/JobList";
import ChangeInfoBusiness from "../pages/user/ChangeInfoBusiness";
import JobDetail from "../pages/user/JobDetail";
import { createBrowserRouter } from "react-router-dom";
import AboutUs from "../pages/user/AboutUs";
import Contact from "../pages/user/Contact";
import JobSearch from "../pages/user/JobSearch";
import AdminHome from "../pages/admin/AdminHome";
import Home from "../pages/user/Home";
import User from "../pages/admin/User";
import HomepageBusiness from "../pages/enterprise/HomepageBusiness";
import CalenderBusiness from "../pages/enterprise/CalenderBusiness";
import RecruitmentNews from "../pages/enterprise/RecruitmentNews";
import CompanyManager from "../pages/admin/CompanyManager";
import CandidateDetail from "../pages/user/CandidateDetail";
import JobSaved from "../pages/user/JobSaved";
import InfoBusiness from "../pages/enterprise/InfoBusiness";
// import CVManager from "../pages/admin/CVManager";
import ManageCV from "../pages/user/ManageCV";
import CvLanguage from "../pages/admin/CvLanguage";
import Certificate from "../pages/admin/Certificate";

export const routes = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/home-page", element: <ApplyJobs />, children: [{}] },
  { path: "/login", element: <Login />, children: [{}] },
  { path: "/register", element: <Register />, children: [{}] },
  { path: "/candidate", element: <Candidate />, children: [{}] },
  {
    path: "/candidate-detail/:id",
    element: <CandidateDetail />,
    children: [{}],
  },
  { path: "/list-job", element: <JobList />, children: [{}] },
  { path: "/changeinfo", element: <ChangeInfoBusiness />, children: [{}] },
  { path: "/infor-business", element: <InfoBusiness />, children: [{}] },
  { path: "/apply-job", element: <ApplyJobs />, children: [{}] },
  { path: "/job-detail/:id", element: <JobDetail /> },
  { path: "/aboutUs", element: <AboutUs />, children: [{}] },
  { path: "/contact", element: <Contact />, children: [{}] },
  { path: "/job-search", element: <JobSearch />, children: [{}] },
  { path: "/job-saved", element: <JobSaved /> },
  { path: "/manage-cv", element: <ManageCV />, children: [{}] },
  { path: "/admin", element: <AdminHome />, children: [{}] },
  { path: "/admin/user", element: <User />, children: [{}] },
  { path: "/homepageBusiness", element: <HomepageBusiness />, children: [{}] },
  { path: "/calendarBusiness", element: <CalenderBusiness />, children: [{}] },
  { path: "/recruitmentNew", element: <RecruitmentNews />, children: [{}] },
  { path: "/admin/company-manager",element: <CompanyManager />,children: [{}]},
  { path: "/admin/cv-manager", element:<ManageCV/>,children:[{}]},
  { path: "/admin/cvLanguage", element:<CvLanguage/>,children:[{}]},
  { path: "/admin/certificate", element:<Certificate/>,children:[{}]}

  


]);
