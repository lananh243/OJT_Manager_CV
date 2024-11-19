import Header from "./Header";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useEffect } from "react";

export default function BusinessLayout() {
  const navigate = useNavigate();
  const userLogin = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (userLogin?.role !== "enterprise") {
      navigate("/login");
    }
  });
  return (
    <>
      <Header />
      {userLogin?.role !== "enterprise" ? navigate("/login") : <Outlet />}
      <Footer />
    </>
  );
}
