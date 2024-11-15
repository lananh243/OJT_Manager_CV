import React, { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin";
import axios from "axios";
import { Select } from "antd";
import { Input } from "antd";

export default function CVManager() {
  const [cvData, setCvData] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [languageFilter, setLanguageFilter] = useState(""); // Language filter
  const [searchQuery, setSearchQuery] = useState(""); // Search filter
  const [totalPages, setTotalPages] = useState<number>(0); // Thêm biến này để lưu số trang
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  // Chuyển tới trang tiếp theo
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  // Quay lại trang trước
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Chọn vào trang chỉ định
  const handleChangePage = (page: number) => {
    setCurrentPage(page);
  };
  const fetchData = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/profile-cv?_page=${currentPage}&limit=${pageSize}`
      );
      setCvData(response.data); // Set CV data
      if (response.headers["x-total-count"]) {
        const totalRecords = parseInt(response.headers["x-total-count"]);
        setTotalRecord(totalRecords);
        setTotalPages(Math.ceil(totalRecords / pageSize));
      }
    } catch (error) {
      console.error("Error fetching CV:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredCvData = cvData.filter((item: any) => {
    const matchesStatus =
      statusFilter === "" || item.cv.status === (statusFilter === "active");
    const matchesLanguage =
      languageFilter === "" || item.cv.cvLanguage.code === languageFilter;
    const matchesSearch = item.cv.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesStatus && matchesLanguage && matchesSearch;
  });

  return (
    <>
      <div className="flex h-screen">
        <MenuAdmin />
        <div className="flex-1 p-3 min-h-screen">
          <div className="p-5">
            <h1 className="text-3xl font-bold mb-4">Quản Lí CV</h1>
            <div className="bg-red-700 w-full h-[1px]"></div> <br />

            <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-end">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} // Handle search query change
                className="border rounded-md p-2 sm:max-w-xs"
                placeholder="Nhập tên chủ sở hữu, tên ..."
              />
              <Select
                value={statusFilter} // Display the selected status
                onChange={(value) => setStatusFilter(value)}
                placeholder="Chọn trạng thái"
                style={{ width: 150, height: 43 }}
                options={[
                  { value: "", label: "Chọn trạng thái" },
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                ]}
              />
              <Select
                value={languageFilter}
                defaultValue="Chọn ngôn ngữ"
                onChange={(value) => setLanguageFilter(value)}
                className="border rounded-md  sm:max-w-[180px]"
                style={{ width: 150, height: 43 }}
                options={[
                  { value: "", label: "Chọn ngôn ngữ" },
                  { value: "en", label: "English" },
                  { value: "vi", label: "Vietnamese" },
                  { value: "jp", label: "Japanese" },
                ]}
              />
            </div>

            <div className="border rounded-lg bg-white overflow-x-auto">
              <table className="min-w-full bg-white shadow-md rounded-lg border border-gray-200">
                <thead>
                  <tr className="bg-[#FFF6F7] text-gray-700">
                    <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                      ID
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                      | Chủ CV
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                      | Ngôn ngữ
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                      | URL PDF
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                      | Trạng thái
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                      | Chỉnh sửa
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCvData.map((item: any) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-100 border-t border-gray-200"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">{item.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {item.cv.title}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <select className="border rounded-md p-1 w-[120px]">
                          <option
                            value="en"
                            // selected={item.cv.cvLanguage.code === "en"}
                          >
                            English
                          </option>
                          <option
                            value="vi"
                            // selected={item.cv.cvLanguage.code === "vi"}
                          >
                            Vietnamese
                          </option>
                          <option
                            value="jp"
                            // selected={item.cv.cvLanguage.code === "jp"}
                          >
                            Japanese
                          </option>
                        </select>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <a
                          href={item.cv.imgCV}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View PDF
                        </a>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            item.cv.status
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {item.cv.status ? "ACTIVE" : "INACTIVE"}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap space-x-2">
                        <button className="text-gray-600 hover:text-gray-900">
                          <img
                            src="../src/assets/icons/Pencil.png"
                            alt="Edit"
                          />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <svg
                            width="20"
                            height="20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M17.5 4.98333C14.725 4.70833 11.9333 4.56667 9.15 4.56667C7.5 4.56667 5.85 4.65 4.2 4.81667L2.5 4.98333"
                              stroke="#676767"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M7.08301 4.14167L7.26634 3.05001C7.39967 2.25834 7.49967 1.66667 8.90801 1.66667H11.0913C12.4997 1.66667 12.608 2.29167 12.733 3.05834L12.9163 4.14167"
                              stroke="#676767"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M15.7087 7.61667L15.167 16.0083C15.0753 17.3167 15.0003 18.3333 12.6753 18.3333H7.32533C5.00033 18.3333 4.92533 17.3167 4.83366 16.0083L4.29199 7.61667"
                              stroke="#676767"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M8.6084 13.75H11.3834"
                              stroke="#676767"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M7.91699 10.4167H12.0837"
                              stroke="#676767"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-12 float-end flex">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  onClick={() => handleChangePage(index + 1)}
                  className={`w-[40px] h-[40px] rounded-full ${
                    index + 1 === currentPage
                      ? "bg-[#F8E9EA] text-[#AB1F24]"
                      : "text-[#919191]"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
              <div className="flex gap-3 ml-2">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
                >
                  <img src="../src/assets/images/arrow-left.svg" alt="" />
                </button>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
                >
                  <img src="../src/assets/images/arrow-right.png" alt="" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
