import React from "react";
import Header from "../../components/Header";
import { UploadOutlined } from "@ant-design/icons";
import { Button, message, Upload } from "antd";

export default function ChangeInfoBusiness() {
  return (
    <>
      <Header />
      <div className="flex">
        <div className="w-[402px] h-[720px] border border-#F4F4F4-50 pt-[24px] px-[32px]">
          <div className="border-none w-[338px] h-[392px]">
            <div className="flex gap-[12px] ">
              <img src="../src/assets/images/Dropdown.png" />
              <div>
                <h1 className="font-bold text-lg">
                  Cập nhật thông tin cá nhân
                </h1>
                <p className="text-gray-400">rikkeiedu123@gmail.com</p>
              </div>
            </div>
            <br />
            <hr />
            <div className="border-none w-[338px] h-[392px] pt-[24px]">
              <div className="flex gap-[12px]">
                <img
                  className="w-[20px] h-[20px]"
                  src="../src/assets/icons/icon1.png"
                  alt=""
                />
                <h1 className="text-gray-900 font-semibold text-[16px]">
                  Thông tin doanh nghiệp
                </h1>
              </div>
              <br />
              <br />
              <div className="flex gap-[12px]">
                <img
                  className="w-[20px] h-[20px]"
                  src="../src/assets/icons/note-2.png"
                  alt=""
                />
                <h1 className="text-gray-900 font-semibold text-[16px]">
                  Tin tuyển dụng
                </h1>
              </div>
              <br />
              <br />
              <div className="flex gap-[12px]">
                <img src="../src/assets/icons/icon3.png" alt="" />
                <h1 className="text-gray-900 font-semibold text-[16px]">
                  Lịch Phỏng Vấn
                </h1>
              </div>
            </div>
          </div>
        </div>
        {/* form input */}
        <div className="bg-gray-100 w-full">
          <h1 className="px-[50px] pt-[24px] font-bold">Ảnh đại diện</h1>
          <div className="flex gap-10">
            <div className="flex flex-col">
              <div className="relative">
                <img
                  className="px-[24px] pt-[32px]"
                  src="../src/assets/images/Avatar.png"
                />

                <Upload className="absolute bottom-0">
                  <img
                    className="w-8 h-8 ml-[170px] "
                    src="../src/assets/images/Frame 3705.png"
                    alt="icon"
                  />
                </Upload>
              </div>
              <p className="text-gray-500 px-[24px] pt-6">
                Kích thước ảnh nhỏ nhất: 200 x 200px,
                <br />
                định dạng PNG hoặc JPG
              </p>
            </div>
            <div>
              <div className=" items-center px-[50px]">
                <h1 className="font-bold text-[20px]">
                  Cập nhật thông tin cá nhân
                </h1>
                <p className="text-gray-500">
                  Quản lý thông tin hồ sơ để bảo mật tài khoản
                </p>
              </div>
              <div className="mt-4 flex gap-[20px] px-[50px] pt-[20px]">
                <div>
                  <p className="text-gray-500">Tên đăng nhập</p>
                  <div className="flex gap-5 items-center">
                    <input
                      className="border rounded-md w-[282px] px-4 h-[44px]"
                      type="text"
                    />
                    <img
                      className=" absolute ml-64"
                      src="../src/assets/icons/Pencil.png"
                      alt=""
                    />
                  </div>

                  <br />
                  <p className="text-gray-500">Email</p>
                  <div className="flex gap-5 items-center">
                    <input
                      className="border px-4 rounded-md w-[282px] h-[44px]"
                      type="text"
                    />
                    <img
                      className=" absolute ml-64"
                      src="../src/assets/icons/Pencil.png"
                      alt=""
                    />
                  </div>
                  <br />
                  <p className="text-gray-500">Số điện thoại</p>
                  <div className="flex gap-5 items-center">
                    <input
                      className="border px-4 rounded-md w-[282px] h-[44px]"
                      type="text"
                    />
                    <img
                      className=" absolute ml-64"
                      src="../src/assets/icons/Pencil.png"
                      alt=""
                    />
                  </div>
                </div>
                <br></br>
                <div>
                  <p className="text-gray-500">Tên</p>
                  <div className="flex gap-5 items-center">
                    <input
                      className="border px-4 rounded-md w-[282px] h-[44px] px-4"
                      type="text"
                    />
                    <img
                      className=" absolute ml-64"
                      src="../src/assets/icons/close-circle.png"
                      alt=""
                    />
                  </div>
                  <br />
                  <p className="text-gray-500">Ngày sinh</p>
                  <div className="flex  gap-5 items-center">
                    <input
                      className="border px-4 rounded-md w-[282px] h-[44px]"
                      type="text"
                    />
                    <img
                      className=" absolute ml-60"
                      src="../src/assets/icons/icon3.png"
                      alt=""
                    />
                  </div>
                  <br />
                  <p className="text-gray-500">Giới tính</p>
                  <div className="flex  gap-5 items-center">
                    <select
                      className="border px-4 rounded-md w-[282px] h-11"
                      name=""
                      id=""
                    >
                      <option value="boy">Nam </option>
                      <option value="girl">Nữ</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <br />
          {/* button */}
          <div className="flex gap-[10px] justify-center ml-[550px]">
            <button className="w-[161px] h-12 bg-gray-200 rounded-md">
              Hủy
            </button>
            <button className="text-white bg-red-700 w-[213px] h-[48px] rounded-md">
              Cập nhật
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
