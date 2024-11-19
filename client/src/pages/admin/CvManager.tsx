import React, { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin";
import { Select, Input, Button, Modal } from "antd";
import apiInstance from "../../api/instance";

export default function CVManager() {
  const [cvData, setCvData] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [languageFilter, setLanguageFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);

  console.log(totalPages);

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
      const response = await apiInstance.get("profile-cv");

      setCvData(response.data);

      console.log("res: ", response);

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
  const showModal = () => {
    Modal.warning({
      title: "Xác nhận CV",
      content: "Bạn có chắc muốn xóa CV này?",
      okText: " Đồng Ý",
      cancelText: "Hủy Bỏ",
      onOk: () => {
        console.log("Đã Xóa");
      },
      onCancel: () => {
        console.log("Đã Hủy");
      },
      okCancel: true,
    });
  };
  return (
    <>
      <div className="flex h-screen">
        <MenuAdmin />
        <div className="flex-1 p-3 min-h-screen">
          <div className="p-5">
            <h1 className="text-3xl font-bold mb-4">Quản Lí CV</h1>
            <div className="bg-red-700 w-full h-[1px] mb-4"></div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-end">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border rounded-md p-2 sm:max-w-xs"
                placeholder="Nhập tên chủ sở hữu, tên ..."
              />
              <Select
                value={statusFilter}
                onChange={(value) => setStatusFilter(value)}
                placeholder="Chọn trạng thái"
                style={{ width: 150 }}
                options={[
                  { value: "", label: "Chọn trạng thái" },
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                ]}
              />
              <Select
                value={languageFilter}
                onChange={(value) => setLanguageFilter(value)}
                placeholder="Chọn ngôn ngữ"
                style={{ width: 150 }}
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
                  {cvData.map((item: any) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-100 border-t border-gray-200"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">{item.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {item.title}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <select className="border rounded-md p-1 w-[120px]">
                          <option
                            value="en"
                            // selected={item.cvLanguage.code === "en"}
                          >
                            English
                          </option>
                          <option
                            value="vi"
                            // selected={item.cvLanguage.code === "vi"}
                          >
                            Vietnamese
                          </option>
                          <option
                            value="jp"
                            // selected={item.cvLanguage.code === "jp"}
                          >
                            Japanese
                          </option>
                        </select>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <a
                          href={item.pdfUrl}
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
                            item.status === "active"
                              ? "bg-green-100 text-green-800"
                              : item.status === "inactive"
                              ? "bg-red-100 text-red-800"
                              : ""
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap space-x-2">
                        <Button className="text-gray-600 hover:text-gray-900">
                          Sửa
                        </Button>
                        <Button type="dashed" onClick={showModal}>
                          Xóa
                        </Button>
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
              <div className="flex gap-3 ml-2 mb-[80px]">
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
