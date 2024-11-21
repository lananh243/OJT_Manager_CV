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
import JobSaved from "../pages/user/JobSaved";
import ManageCV from "../pages/user/ManageCV";
import AdminHome from "../pages/admin/AdminHome";
import Home from "../pages/user/Home";
import User from "../pages/admin/User";
import HomepageBusiness from "../pages/enterprise/HomepageBusiness";
import CalenderBusiness from "../pages/enterprise/CalenderBusiness";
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
import ClientLayout from "@/layouts/ClientLayout";
import ChangeInfoBussiness from "@/pages/enterprise/ChangeInfoBussiness";
import RecruitmentNews from "@/pages/enterprise/RecruitmentNews";
import EditRecruitment from "@/pages/enterprise/EditRecruitment";
import EditInfoBusiness from "@/pages/enterprise/EditInfoBusiness";
import IntroduceProfile from "@/pages/enterprise/IntroduceProfile";

// import CVManager from "../pages/admin/CVmanager";
// import ChangeInfoCandidate from "../pages/user/ChangeInfocandidate";

export const routes = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/home-page", element: <ApplyJobs /> },
  { path: "/candidate", element: <Candidate /> },
  {
    path: "/candidate-detail/:id",
    element: <CandidateDetail />,
  },
  { path: "/list-job", element: <JobList /> },
  { path: "/changeinfo", element: <ChangeInfoCandidate /> },
  { path: "/infor-business/:id", element: <InfoBusiness /> },
  { path: "/apply-job", element: <ApplyJobs /> },
  { path: "/job-detail/:id", element: <JobDetail /> },
  { path: "/aboutUs", element: <AboutUs /> },
  { path: "/contact", element: <Contact /> },
  { path: "/job-search", element: <JobSearch /> },
  { path: "/job-saved/:id", element: <JobSaved /> },
  { path: "/manage-cv", element: <ManageCV /> },
  {
    path: "/manageCandidate-certificate",
    element: <ManagerCertificateCandidate />,
  },

  {
    path: "/private",
    element: <ClientLayout />,
    children: [
      { index: true, element: <ChangeInfoCandidate /> },
      { path: "job-saved/:id", element: <JobSaved /> },
      { path: "manage-cv", element: <ManageCV /> },
    ],
  },

  { path: "/admin", element: <AdminHome /> },
  { path: "/admin/user", element: <User /> },
  { path: "/homepageBusiness", element: <HomepageBusiness /> },
  { path: "/changeInfo-Business", element: <ChangeInfoBussiness /> },
  { path: "/editinfo-business/:id", element: <EditInfoBusiness /> },
  { path: "/introduceProfile/:id", element: <IntroduceProfile /> },


  { path: "/calendarBusiness", element: <CalenderBusiness /> },
  { path: "/recruitmentNew/:id", element: <RecruitmentNews /> },
  { path: "/edit-editRecruitment/:id", element: <EditRecruitment /> },


  
  {
    path: "/admin/company-manager",
    element: <CompanyManager />,
  },
  { path: "/admin/cv-manager", element: <CVManager /> },
  { path: "/admin/cvLanguage", element: <CvLanguage /> },
  { path: "/admin/certificates", element: <Certificate /> },

  {
    path: "/changePassBusiness",
    element: <ChangePassBusiness />,
  },
]);
