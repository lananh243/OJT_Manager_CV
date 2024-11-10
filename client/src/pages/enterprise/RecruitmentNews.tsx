import React from "react";
import Header from "../../components/Header";
import MenuBusiness from "../../components/MenuBusiness";
import Footer from "../../components/Footer";

export default function RecruitmentNews() {
  return (
    <>
      <Header />
      <div className="flex">
        <MenuBusiness />
        <div className="bg-gray-100 w-full">
          <div className="container mx-auto p-6 space-y-6">
            <h1 className="text-2xl font-semibold">Quản lý tin tuyển dụng</h1>

            <div className="flex space-x-4 ">
              <button className="px-4 py-2 text-black font-bold rounded-md">
                Tất cả{" "}
                <span className="ml-1 bg-red-700 px-2 h-[22px] text-white w-[39px] rounded-full text-sm">
                  99+
                </span>
              </button>
              <button className="px-4 py-2 font-bold text-black-700 rounded-md">
                Đang hiển thị{" "}
                <span className="ml-2 bg-red-700  text-white px-2 rounded-full text-sm">
                  99+
                </span>
              </button>
              <button className="px-4 py-2 font-bold  text-gray-700 rounded-md">
                Đang xét duyệt{" "}
                <span className="ml-2 bg-red-700 text-white px-2 rounded-full text-sm">
                  99+
                </span>
              </button>
              <button className="px-4 py-2 font-bold  text-black rounded-md">
                Bị từ chối{" "}
                <span className="ml-2 bg-red-700 px-2 rounded-full text-white text-sm">
                  99+
                </span>
              </button>
              <button className="px-4 py-2 font-bold text-black rounded-md">
                Không công khai{" "}
                <span className="ml-2 bg-red-700 px-2 rounded-full text-white text-sm">
                  99+
                </span>
              </button>
            </div>
            <hr />
            <div className="relative bg-white w-[982px] h-[792px]">
              <div className="pt-10 px-10">
                <input
                  type="text"
                  placeholder="Tìm kiếm tin tuyển dụng theo tiêu đề hoặc mã tin"
                  className="w-[454px] h-11 max-w-xl pl-10 pr-4 py-2 border rounded-md"
                />
                <img
                  className="absolute  top-12 left-12"
                  src="../src/assets/icons/search-normal.png"
                  alt=""
                />
              </div>

              <div className="bg-white pt-7 px-10  rounded-lg overflow-hidden">
                <table className="w-full px-10">
                  <thead className="bg-gray-50 ">
                    <tr>
                      <img
                        className="px-4 pt-3"
                        src="../src/assets/icons/setting-2.png"
                        alt=""
                      />

                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        TIN TUYỂN DỤNG
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        THỜI GIAN HIỂN THỊ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        TOÀN BỘ THỜI GIAN HIỂN THỊ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody className="bg-white  divide-y divide-gray-200">
                    <tr>
                      <img
                        className="pt-6 px-4"
                        src="../src/assets/icons/edit-2.png"
                        alt=""
                      />{" "}
                      <br />
                      <img
                        className="px-4 w-12"
                        src="../src/assets/icons/trash.png"
                        alt=""
                      />
                      
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500 h-5 bg-gray-200 rounded items-center ">#123456</span>
                            <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700">
                              Đang hiển thị
                            </span>
                          </div>
                          <div className="font-medium text-[14px]">
                            Sales IT làm việc tại Tokyo - Nagoya - Osaka
                          </div>
                          <div className="text-sm text-gray-500">
                            20CV ứng tuyển chưa xem
                          </div>
                          <button className="bg-red-100 rounded-md w-[110px]  h-[30px] text-red-800">
                            Xem CV (20)
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span><img src="../src/assets/icons/people.png" alt="" /></span>
                            <span className="text-[12px]">Lượt ứng tuyển:</span>
                            <span className="text-[12px] font-medium">18</span>
                          </div>
                          <div>
                            
                          </div>
                          <span><img src="../src/assets/icons/calendar-2.png" alt="" /></span>
                          <span className="text-[12px]">10/10/2024 - Hiện tại</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span><img src="../src/assets/icons/people.png" alt="" /></span>
                            <span className="text-[12px]">Lượt ứng tuyển:</span>
                            <span className="text-[12px] font-medium">18</span>
                          </div>
                          <div>
                            
                          </div>
                          <span><img src="../src/assets/icons/calendar-2.png" alt="" /></span>
                          <span className="text-[12px]">10/10/2024 - Hiện tại</span>
                        </div>
                      </td>
                      <td className="px-6 py-4"></td>
                    </tr>
                    <tr>
                    <img
                        className="pt-6 px-4"
                        src="../src/assets/icons/edit-2.png"
                        alt=""
                      />{" "}
                      <br />
                      <img
                        className="px-4 w-12"
                        src="../src/assets/icons/trash.png"
                        alt=""
                      />
                    <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500 h-5 bg-gray-200 rounded items-center ">#123456</span>
                            <span className="text-xs px-2 py-0.5 rounded bg-yellow-100 text-orange-700">
                              Đang xét duyệt
                            </span>
                          </div>
                          <div className="font-medium text-[14px]">
                            Sales IT làm việc tại Tokyo - Nagoya - Osaka
                          </div>
                          <div className="text-sm text-gray-500">
                            20CV ứng tuyển chưa xem
                          </div>
                          <button className="bg-red-100 rounded-md w-[110px]  h-[30px] text-red-800">
                            Xem CV (20)
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span><img src="../src/assets/icons/people.png" alt="" /></span>
                            <span className="text-[12px]">Lượt ứng tuyển:</span>
                            <span className="text-[12px] font-medium">18</span>
                          </div>
                          <div>
                            
                          </div>
                          <span><img src="../src/assets/icons/calendar-2.png" alt="" /></span>
                          <span className="text-[12px]">10/10/2024 - Hiện tại</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span><img src="../src/assets/icons/people.png" alt="" /></span>
                            <span className="text-[12px]">Lượt ứng tuyển:</span>
                            <span className="text-[12px] font-medium">18</span>
                          </div>
                          <div>
                            
                          </div>
                          <span><img src="../src/assets/icons/calendar-2.png" alt="" /></span>
                          <span className="text-[12px]">10/10/2024 - Hiện tại</span>
                        </div>
                      </td>
                      <td className="px-6 py-4"></td>
                    </tr>

                    {/* 3 */}
                    <tr>
                    <img
                        className="pt-6 px-4"
                        src="../src/assets/icons/edit-2.png"
                        alt=""
                      />{" "}
                      <br />
                      <img
                        className="px-4 w-12"
                        src="../src/assets/icons/trash.png"
                        alt=""
                      />
                    <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500 h-5 bg-gray-200 rounded items-center ">#123456</span>
                            <span className="text-xs px-2 py-0.5 rounded bg-red-50 text-red-700">
                             Bị từ chối
                            </span>
                          </div>
                          <div className="font-medium text-[14px]">
                            Sales IT làm việc tại Tokyo - Nagoya - Osaka
                          </div>
                          <div className="text-sm text-gray-500">
                            20CV ứng tuyển chưa xem
                          </div>
                          <button className="bg-red-100 rounded-md w-[110px]  h-[30px] text-red-800">
                            Xem CV (20)
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span><img src="../src/assets/icons/people.png" alt="" /></span>
                            <span className="text-[12px]">Lượt ứng tuyển:</span>
                            <span className="text-[12px] font-medium">18</span>
                          </div>
                          <div>
                            
                          </div>
                          <span><img src="../src/assets/icons/calendar-2.png" alt="" /></span>
                          <span className="text-[12px]">10/10/2024 - Hiện tại</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span><img src="../src/assets/icons/people.png" alt="" /></span>
                            <span className="text-[12px]">Lượt ứng tuyển:</span>
                            <span className="text-[12px] font-medium">18</span>
                          </div>
                          <div>
                            
                          </div>
                          <span><img src="../src/assets/icons/calendar-2.png" alt="" /></span>
                          <span className="text-[12px]">10/10/2024 - Hiện tại</span>
                        </div>
                      </td>
                      <td className="px-6 py-4"></td>
                    </tr>
                  </tbody>
                  
                </table>
                  {/* phan trang */}
          <div className="flex items-center justify-center min-h-screen pb-[850px] ml-[450px] ">
            <div className="flex items-center space-x-2">
              {/* <!-- Page number 1 (active) --> */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 text-red-400 font-semibold">
                1
              </div>

              {/* <!-- Page number 2 --> */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200 cursor-pointer">
                2
              </div>

              {/* <!-- Dots --> */}
              <div className="text-gray-600">...</div>

              {/* <!-- Page number 8 --> */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200  cursor-pointer">
                8
              </div>

              {/* <!-- Page number 9 --> */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full text-gray-600 hover:bg-gray-200 cursor-pointer">
                9
              </div>

              {/* <!-- Previous arrow button --> */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200  text-xl cursor-pointer">
                &lt;
              </div>

              {/* <!-- Next arrow button --> */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200  text-xl cursor-pointer">
                &gt;
              </div>
            </div>
          </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
