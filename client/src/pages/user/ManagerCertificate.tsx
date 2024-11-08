import React, { useState } from "react";
import Header from "../../components/Header";
import MenuBusiness from "../../components/MenuBusiness";
import Footer from "../../components/Footer";

export default function ManagerCertificate() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <Header />
      <div className="flex pt-5">
        <MenuBusiness />
        <div className="bg-gray-100 w-full flex">
          <div className="pt-7 ">
            <div className="flex">
              <div className="px-[24px] ">
                <h1 className="font-bold text-xl">Danh sách Chứng chỉ</h1>
                <p className="text-gray-500 pt-2">
                  Hãy xem và cập nhật chứng chỉ của bạn.
                </p>
              </div>
              <button
                onClick={openModal}
                className="bg-red-100 w-[186px] h-12 items-center flex gap-3 rounded-lg px-4 ml-[400px]"
              >
                <img src="../src/assets/icons/icon6.png" alt="" />
                <p className="text-red-500">Thêm chứng chỉ</p>
              </button>
            </div>

            {/* table */}
            <div className="px-[34px] pt-7 ">
              <table className="min-w-full rounded-3xl">
                <thead>
                  <tr className="bg-red-50">
                    <th className="px-4 py-2 text-left text-red-700 font-medium">
                      STT
                    </th>
                    <th className="px-4 py-2 text-left text-red-700 font-medium">
                      Loại chứng chỉ/bằng cấp
                    </th>
                    <th className="px-4 py-2 text-left text-red-700 font-medium">
                      Xếp loại
                    </th>
                    <th className="px-4 py-2 text-left text-red-700 font-medium">
                      Thời hạn/ Ngày cấp
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {/* Sample Row */}
                  <tr className="hover:bg-gray-100">
                    <td className="px-4 py-2">1</td>
                    <td className="px-4 py-2 text-[16px]">TOEIC</td>
                    <td className="px-4 py-2">780/990</td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-[8px] text-black">
                        10/12/2025
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-100">
                    <td className="px-4 py-2">2</td>
                    <td className="px-4 py-2 text-[16px]">TOEIC</td>
                    <td className="px-4 py-2">780/990</td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-[8px] text-black">
                        10/12/2025
                      </div>
                    </td>
                  </tr>
                  {/* Additional rows can be added similarly */}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-8 w-[460px] h-[490px]">
            <h2 className="text-xl font-bold mb-4">Thêm Chứng Chỉ</h2>
            <hr className="mb-4" />
            <label className="block mb-2">Chứng chỉ/Bằng cấp</label>
            <select className="border rounded w-full h-11" name="" id="">
              <option value="TOEIC">TOEIC</option>
              <option value="CNTT">Kỹ sư CNTT</option>
              <option value="Thạc sĩ ">Thạc sĩ Khoa học Máy tính</option>
              <option value="IELTS">IELTS</option>
            </select>
            <br />
            <br />
            <label className="block mb-2">Xếp loại</label>
            <input
              type="text"
              placeholder="780/990"
              className="w-full p-2 border border-gray-300  h-11 rounded mb-4"
            />
            <br />
            <br />
            <label className="block mb-2 relative">Thời hạn/ Ngày cấp</label>
            <img
              className="absolute pt-3 px-2 z-20"
              src="../src/assets/icons/icon3.png"
              alt="icon"
            />
            <input
              type="date"
              placeholder=""
              className="w-full p-2 border px-10 border-gray-300 h-11 rounded mb-4 custom-date-input"
            />

            <br />
            <br />
            <div className="flex justify-end gap-4">
              <button
                onClick={closeModal}
                className="bg-gray-200 px-4 py-2 rounded"
              >
                Hủy
              </button>
              <button
                onClick={closeModal}
                className="bg-red-500 text-white px-4 py-2 rounded flex items-center gap-2"
              >
                <span>+</span> Thêm Chứng chỉ
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
