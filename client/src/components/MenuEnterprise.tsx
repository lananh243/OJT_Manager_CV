import { getAllCompanies } from "@/services/companies.service";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useParams } from "react-router-dom";
export default function MenuEnterprise() {
  const { id } = useParams();
  console.log(id);
  
  return (
    <>
      <div className="w-[402px] border border-#F4F4F4-50 pt-[24px] px-[32px]">
        <div className="border-none w-[338px] h-[392px]">
          <div className="flex gap-[12px] ">
            <img src="../src/assets/images/Avatar.png" />
            <div>
              <h1 className="font-bold text-lg">Phu Quy</h1>
              <p className="text-gray-400">phuquy1232@gmail.com</p>
            </div>
          </div>
          <br></br>
          <hr />
          <div className="border-none w-[338px] h-[392px] pt-[24px]">
            <div
              id="menu-enterprise"
              className="flex flex-col gap-2 border-none w-[338px]"
            >
              <NavLink
                to={`/infor-business/${id}`}
                className="flex gap-[12px] items-center p-3 rounded-md transition-all hover:bg-red-50"
              >
                <img
                  className="w-[20px] h-[20px]"
                  src="../src/assets/icons/icon1.png"
                  alt="Icon 1"
                />
                <h1 className="text-gray-900 font-semibold text-[16px]">
                  Thông tin doanh nghiệp
                </h1>
              </NavLink>
            </div>
            <br></br>
            <br />
            <div
              id="menu-enterprise"
              className="flex flex-col gap-2 border-none w-[338px]"
            >
              <NavLink
                to={`/recruitmentNew/${id}`}
                className="flex gap-[12px] items-center p-3 rounded-md transition-all hover:bg-red-50"
              >
                <img
                  className="w-[20px] h-[20px]"
                  src="../src/assets/icons/icon2.png"
                  alt="Icon 1"
                />
                <h1 className="text-gray-900 font-semibold text-[16px]">
                  Tin tuyển dụng
                </h1>
              </NavLink>
            </div>
            <br></br>
            <br />
            <div
              id="menu-enterprise"
              className="flex flex-col gap-2 border-none w-[338px]"
            >
              <NavLink
                to={`/calendarBusiness/${id}`}
                className="flex gap-[12px] items-center p-3 rounded-md transition-all hover:bg-red-50"
              >
                <img
                  className="w-[20px] h-[20px]"
                  src="../src/assets/icons/award.png"
                  alt="Icon 1"
                />
                <h1 className="text-gray-900 font-semibold text-[16px]">
                  Lịch phỏng vấn
                </h1>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
