import React from "react";
import { useNavigate } from "react-router-dom";

export default function MenuAdmin() {
  const navigate = useNavigate();
  const handleUser = () => {
    navigate("/admin/user");
  };
  const handleCompany = () => {
    navigate("/admin/company-manager",);
  };
  const handleCV = ()=>{
    navigate("/admin/cv-manager");
  }
  ;
  const handleCVLang = ()=>{
    navigate("/admin/cvLanguage");
  }
  const handleCertificate = ()=>{
    navigate("/admin/certificate");
  }
  return (
    <div>
      <div className="w-[250px] h-screen bg-red-600 p-[17px] ">
        <img
          className="w-[290px] h-[60px] bg-white p-[10px]"
          src="../src/assets/images/Logo.png"
          alt=""
        />
        <br />
        <hr />
        <br />
        <ul className="flex flex-col gap-[30px] p-[10px]">
          <li
            onClick={handleUser}
            className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px] cursor-pointer "
          >
            Người dùng
          </li>
          <li
            onClick={handleCV}
           className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px] cursor-pointer ">
            CV
          </li>
          <li
            onClick={handleCVLang}
           className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px] cursor-pointer ">
            CV Language
          </li>
          <li
            onClick={handleCompany}
            className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px] cursor-pointer "
          >
            Doanh nghiệp
          </li>
          <li className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px] cursor-pointer ">
            Công việc
          </li>
          <li 
            onClick={handleCertificate}
            className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px] cursor-pointer ">
            Chứng chỉ
          </li>
        </ul>
      </div>
    </div>
  );
}
