import { NavLink } from "react-router-dom";
export default function MenuBusiness() {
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
          <div className="border-b my-4" />
          <div
            id="menu-business"
            className="border-none w-[338px] flex flex-col gap-2"
          >
            <NavLink
              to="/introduceProfile/:id"
              className="flex gap-[12px] items-center p-3 rounded-md transition-all hover:bg-red-50"
            >
              <img
                className="w-[20px] h-[20px]"
                src="../src/assets/icons/icon1.png"
                alt="Icon 1"
              />
              <h1 className="text-gray-900 font-semibold text-[16px]">
                Thông tin cá nhân
              </h1>
            </NavLink>
            <NavLink
              to="/homepageBusiness"
              className="flex gap-[12px] items-center px-3 py-2 rounded-md"
            >
              <img
                className="w-[20px] h-[20px]"
                src="../src/assets/icons/icon2.png"
                alt="Icon 1"
              />
              <h1 className="text-gray-900 font-semibold text-[16px]">
                Quản lý doanh nghiệp
              </h1>
            </NavLink>

            <NavLink
              to="/changepassbusiness"
              className="flex gap-[12px] items-center px-3 py-2 rounded-md"
            >
              <img
                className="w-[20px] h-[20px]"
                src="../src/assets/icons/icon5.png"
                alt="Icon 1"
              />
              <h1 className="text-gray-900 font-semibold text-[16px]">
                Đổi mật khẩu
              </h1>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}