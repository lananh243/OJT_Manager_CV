import React, { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet, useNavigate } from "react-router-dom";

export default function ClientLayout() {
  const navigate = useNavigate();
  const userLogin = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (userLogin?.role !== "candidate") {
      navigate("/403");
    }
  });

  return (
    <>
      <Header />
      {userLogin?.role !== "candidate" ? navigate("/403") : <Outlet />}
      <Footer />
    </>
  );
}
