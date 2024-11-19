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
// import ManageCV from "../pages/user/ManageCV";
import Certificate from "../pages/admin/Certificate";
import CvLanguage from "../pages/admin/CvLanguage";
import ChangePassBusiness from "../pages/enterprise/ChangePassBusiness";
import ManagerCertificateCandidate from "../pages/user/ManagerCertificateCandidate";
import ChangeInfoCandidate from "../pages/user/ChangeInfoCandidate";
import CVManager from "../pages/admin/CvManager";
import EditRecruitment from "@/pages/enterprise/EditRecruitment";
import ChangeInfoBussiness from "@/pages/enterprise/ChangeInfoBussiness";
// import CVManager from "../pages/admin/CVmanager";
// import ChangeInfoCandidate from "../pages/user/ChangeInfocandidate";

export const routes = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/home-page", element: <ApplyJobs />, children: [{}] },
  { path: "/login", element: <Login />, children: [{}] },
  { path: "/register", element: <Register />, children: [{}] },
  { path: "/candidate", element: <Candidate />, children: [{}] },
  {
    path: "/candidate-detail/:id",
    element: <CandidateDetail />,
  },
  { path: "/list-job", element: <JobList />, children: [{}] },
  { path: "/changeinfo", element: <ChangeInfoCandidate />, children: [{}] },
  { path: "/infor-business", element: <InfoBusiness />, children: [{}] },
  { path: "/apply-job", element: <ApplyJobs />, children: [{}] },
  { path: "/job-detail/:id", element: <JobDetail /> },
  { path: "/aboutUs", element: <AboutUs />, children: [{}] },
  { path: "/contact", element: <Contact />, children: [{}] },
  { path: "/job-search", element: <JobSearch />, children: [{}] },
  { path: "/manage-cv", element: <ManageCV />, children: [{}] },
  {
    path: "/manageCandidate-certificate",
    element: <ManagerCertificateCandidate />,
  },
  {
    path: "/edit-editRecruitment/:id",
    element: <EditRecruitment />,
    children: [{}],
  },
  { path: "/changeInfo-Business", element: <ChangeInfoBussiness />, children: [{}] },

  { path: "/admin", element: <AdminHome />, children: [{}] },
  { path: "/admin/user", element: <User />, children: [{}] },
  { path: "/homepageBusiness", element: <HomepageBusiness />, children: [{}] },
  { path: "/calendarBusiness", element: <CalenderBusiness />, children: [{}] },
  { path: "/recruitmentNew", element: <RecruitmentNews />, children: [{}] },
  {
    path: "/admin/company-manager",
    element: <CompanyManager />,
    children: [{}],
  },
  { path: "/admin/cv-manager", element: <CVManager />, children: [{}] },
  { path: "/admin/cvLanguage", element: <CvLanguage />, children: [{}] },
  { path: "/admin/certificates", element: <Certificate />, children: [{}] },

  {
    path: "/changePassBusiness",
    element: <ChangePassBusiness />,
    children: [{}],
  },
]);
