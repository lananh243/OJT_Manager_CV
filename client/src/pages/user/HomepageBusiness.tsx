import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function HomepageBusiness() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [companyName, setCompanyName] = useState("");

  // Function to toggle modal visibility
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  // Function to handle company name input
  const handleCompanyNameChange = (e: any) => {
    setCompanyName(e.target.value);
  };

  return (
    <>
      <div className="flex">
        <div className="w-[402px] h-[720px] border border-#F4F4F4-50 pt-[24px] px-[32px]">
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
              <div className="flex gap-[12px]">
                <img
                  className="w-[20px] h-[20px]"
                  src="../src/assets/icons/icon1.png"
                  alt=""
                />
                <h1 className=" text-gray-900 font-semibold text-[16px]">
                  Thông tin cá nhân
                </h1>
              </div>
              <br></br>
              <br></br>
              <div className="flex gap-[12px]">
                <img
                  className="w-[20px] h-[20px]"
                  src="../src/assets/icons/icon2.png"
                  alt=""
                />
                <h1 className=" text-gray-900 font-semibold text-[16px]">
                  Quan Ly CV
                </h1>
              </div>
              <br></br>
              <br></br>
              <div className="flex gap-[12px]">
                <img src="../src/assets/icons/icon3.png" alt="" />
                <h1 className=" text-gray-900 font-semibold text-[16px]">
                  Lich Phong Van
                </h1>
              </div>
              <br></br>
              <br></br>
              <div className="flex gap-[12px]">
                <img src="../src/assets/icons/icon4.png" alt="" />
                <h1 className=" text-gray-900 font-semibold text-[16px]">
                  Quan ly doanh nghiep
                </h1>
              </div>
              <br></br>
              <br></br>
              <div className="flex gap-[12px]">
                <img src="../src/assets/icons/icon5.png" alt="" />
                <h1 className=" text-gray-900 font-semibold text-[16px]">
                  Quan ly doanh nghiep
                </h1>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 w-full p-6">
          <div>
            <div className=" flex justify-between">
              <div>
                <h1 className="text-xl font-semibold mb-4">
                  Danh sách Doanh nghiệp
                </h1>
                <p className="text-gray-600 mb-6">
                  Hãy xem và cập nhật doanh nghiệp của bạn.
                </p>
              </div>

              <button
                onClick={toggleModal}
                className="flex items-center ml-[450px] bg-red-200 text-red-700 w-[215px] h-[48px] px-4 rounded"
              >
                <img
                  src="../src/assets/icons/icon6.png"
                  alt="Add Icon"
                  className="mr-2"
                />
                Thêm Doanh nghiệp
              
              </button>
              
            </div>

            <table className="min-w-full border-collapse  rounded-2xl ">
              <thead>
                <tr className="bg-red-100">
                  <th className="border  px-4 py-2 text-left text-red-700 font-medium">
                    STT
                  </th>
                  <th className="borderpx-4 py-2 text-left text-red-700 font-medium">
                    Tên Doanh nghiệp
                  </th>
                  <th className="border px-4 py-2 text-left text-red-700 font-medium">
                    Trạng thái
                  </th>
                  <th className="border px-4 py-2 text-left text-red-700 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {/* <!-- Sample Row --> */}
                <tr className="hover:bg-gray-100">
                  <td className=" px-4 py-2">1</td>
                  <td className=" px-4 py-2 text-[16px]">
                    Công ty TNHH Rikkei Education
                  </td>
                  <td className=" px-4 py-2">
                    <span className="inline-block px-3 py-1 text-sm font-semibold text-black bg-gray-300 rounded-full">
                      Chờ xác nhận
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-[8px] text-black">
                      Xem chi tiết{" "}
                      <span className="ml-1 material-icons">
                        <img src="../src/assets/icons/icon7.png" alt="" />
                      </span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-100">
                  <td className=" px-4 py-2">2</td>
                  <td className=" px-4 py-2 text-[16px]">
                    Công ty Cổ phần Rikkeisoft
                  </td>
                  <td className="px-4 py-2">
                    <span className="inline-block px-3 py-1 text-sm font-semibold text-green-700 bg-green-300 rounded-full">
                      Đã xác nhận
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-[8px] text-black">
                      Xem chi tiết{" "}
                      <span className="ml-1 material-icons">
                        <img src="../src/assets/icons/icon7.png" alt="" />
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white w-[400px] p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Thêm Doanh Nghiệp</h2>
            <hr className="mb-6" />
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Tên Doanh nghiệp
            </label>
            <input
              type="text"
              value={companyName}
              onChange={handleCompanyNameChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-red-500 mb-4"
              placeholder="Công ty Cổ phần Rikkeisoft"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={toggleModal}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md"
              >
                Hủy
              </button>
              <button
                onClick={() => {
                  /* Add submit logic here if needed */
                }}
                className="bg-red-700 text-white px-4 py-2 rounded-md"
              >
                <div className="flex gap-[6px]">
                     <img src="../src/assets/icons/icon8.png" />
                    <p className="text-white">Thêm Doanh nghiệp</p>
                </div>
               
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
