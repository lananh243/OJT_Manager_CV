import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MenuBusiness from "@/components/MenuBusiness";
import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

export default function IntroduceProfile() {
   
  return (
    <>
      <Header />
      <div className="flex">
        <MenuBusiness />
        {/* Company Profile */}
        <div className="flex-1 shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
             Thông tin cá nhân
            </h2>
            <button 
                className="bg-red-100 flex w-[130px] h-[36px] items-center p-4 rounded-xl ml-4">
                  <img
                    src="../src/assets/icons/edit-2.png"
                    className="w-4 h-4 mr-2"
                    alt="Edit icon"
                  />{" "}
                  <p className="text-red-700">Chỉnh sửa</p>
                </button>
            {/* <button className="inline-flex items-center text-red-600 hover:text-red-700">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Chỉnh sửa
              </button> */}
          </div>
          <div className="flex gap-44">
            <div className="flex p-10 justify-center mb-6">
              <img
                className="h-32 w-32 rounded-full"
                src="../src/assets/images/Avatar.png"
                // alt="Company Logo"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Mã số thuế:
                </label>
                <div className="mt-1 text-gray-900">123</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email:
                </label>
                <div className="mt-1 text-gray-900">pphuonganh@gmail.com</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Lĩnh vực hoạt động:
                </label>
                <div className="mt-1 text-gray-900">Giáo dục</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Quy mô công ty:
                </label>
                <div className="mt-1 text-gray-900">1200</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Số điện thoại:
                </label>
                <div className="mt-1 text-gray-900">09876567899</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Địa chỉ:
                </label>
                <div className="mt-1 text-gray-900">Hải Phòng</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
