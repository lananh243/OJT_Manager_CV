import React from "react";
import MenuAdmin from "../../components/MenuAdmin";

export default function CVManager() {
  return (
    <>
      <div className="flex h-screen bg-gray-100">
        <MenuAdmin></MenuAdmin>
        <div className="flex-1 p-3 bg-gray-100 min-h-screen">
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Quản Lí CV</h1>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-end">
              <input
                type="text"
                placeholder="Nhập tên chủ sở hữu, tên ..."
                className="border rounded-md p-2 sm:max-w-xs"
              />
              <select className="border rounded-md p-2 sm:max-w-[180px]">
                <option value="">Chọn trạng thái</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <select className="border rounded-md p-2 sm:max-w-[180px]">
                <option value="">Chọn ngôn ngữ</option>
                <option value="en">English</option>
                <option value="vi">Vietnamese</option>
                <option value="jp">Japanese</option>
              </select>
            </div>{" "}
            <br /> <br />
            <div className="border rounded-lg bg-white overflow-x-auto">
              <table className="min-w-full  bg-white shadow-md rounded-lg border border-gray-200">
                <thead>
                  <tr className="bg-[#FFF6F7] text-gray-700">
                    <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]  ">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]  ">
                      | Chủ CV
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]  ">
                      | Ngôn ngữ
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]  ">
                      | URL PDF
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]  ">
                      | Trạng thái
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]  ">
                      | Chỉnh sửa
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">1</td>
                    <td className="px-6 py-4 whitespace-nowrap">Jane Smith</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select className="border rounded-md p-1 w-[120px]">
                        <option value="en">English</option>
                        <option value="vi">Vietnamese</option>
                        <option value="jp">Japanese</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a href="#" className="text-blue-600 hover:underline">
                        View PDF
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        ACTIVE
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <button className="text-gray-600 hover:text-gray-900">
                        <img src="../src/assets/icons/Pencil.png" alt="" />
                      </button>

                      <button className="text-gray-600 hover:text-gray-900 ">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M17.5 4.98333C14.725 4.70833 11.9333 4.56667 9.15 4.56667C7.5 4.56667 5.85 4.65 4.2 4.81667L2.5 4.98333"
                            stroke="#676767"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7.08301 4.14167L7.26634 3.05001C7.39967 2.25834 7.49967 1.66667 8.90801 1.66667H11.0913C12.4997 1.66667 12.608 2.29167 12.733 3.05834L12.9163 4.14167"
                            stroke="#676767"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M15.7087 7.61667L15.167 16.0083C15.0753 17.3167 15.0003 18.3333 12.6753 18.3333H7.32533C5.00033 18.3333 4.92533 17.3167 4.83366 16.0083L4.29199 7.61667"
                            stroke="#676767"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M8.6084 13.75H11.3834"
                            stroke="#676767"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7.91699 10.4167H12.0837"
                            stroke="#676767"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
