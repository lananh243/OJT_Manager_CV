import ApplyJobs from "../pages/user/ApplyJobs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Candidate from "../pages/user/Candidate";
import JobList from "../pages/user/JobList";
import JobDetail from "../pages/user/JobDetail";
import { createBrowserRouter } from "react-router-dom";
import AboutUs from "../pages/user/AboutUs";
import Contact from "../pages/user/Contact";
import JobSearch from "../pages/user/JobSearch";
import ManageCV from "../pages/user/ManageCV";
import AdminHome from "../pages/admin/AdminHome";
import Home from "../pages/user/Home";
import User from "../pages/admin/User";
import HomepageBusiness from "../pages/enterprise/HomepageBusiness";
import CalenderBusiness from "../pages/enterprise/CalenderBusiness";
import RecruitmentNews from "../pages/enterprise/RecruitmentNews";
import CompanyManager from "../pages/admin/CompanyManager";
import CandidateDetail from "../pages/user/CandidateDetail";
import InfoBusiness from "../pages/enterprise/InfoBusiness";
import MenuBusiness from "../components/MenuBusiness";
import ChangePassBusiness from "../pages/enterprise/ChangePassBusiness";
import JobSaved from "../pages/user/JobSaved";
import ChangeInfo from "../pages/enterprise/ChangeInfo";
import ChangeInfoBusiness from "../pages/user/ChangeInfoBusiness";
import Modal from "../pages/enterprise/Modal";
import CVManager from "../pages/admin/CvManager";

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
  { path: "/modal/:id", element: <Modal />, children: [{}] },

  { path: "/change-business", element: <ChangeInfo />, children: [{}] },
  { path: "/changeinfo", element: <ChangeInfoBusiness />, children: [{}] },
  { path: "/infor-business", element: <InfoBusiness/>, children: [{}] },
  { path: "/apply-job", element: <ApplyJobs />, children: [{}] },
  { path: "/job-detail/:id", element: <JobDetail /> },
  { path: "/aboutUs", element: <AboutUs />, children: [{}] },
  { path: "/contact", element: <Contact />, children: [{}] },
  { path: "/job-search", element: <JobSearch />, children: [{}] },
  { path: "/manage-cv", element: <ManageCV />, children: [{}] },
  { path: "/admin", element: <AdminHome />, children: [{}] },
  { path: "/admin/user", element: <User />, children: [{}] },
  { path: "/homepageBusiness", element: <HomepageBusiness />, children: [{}] },
  { path: "/calendarBusiness", element: <CalenderBusiness />, children: [{}] },
  { path: "/recruitmentNew", element: <RecruitmentNews />, children: [{}] },
  { path: "/menuBusiness", element: <MenuBusiness />, children: [{}] },
  { path: "/changePassBusiness", element: <ChangePassBusiness />, children: [{}] },
  { path: "/job-saved", element: <JobSaved /> },
  { path: "/admin/cv-manager", element: <CVManager/> },

  {
    path: "/admin/company-manager",
    element: <CompanyManager />,
    children: [{}],
  },
  
]);
