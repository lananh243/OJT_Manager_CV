import { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin";
import { Select, Input, Button, Modal, message } from "antd";
import apiInstance from "../../api/instance";
import useDebounce from "@/hooks/useDebounce";

export default function CVManager() {
  const [cvData, setCvData] = useState<any[]>([]);
  const [cvLanguage, setCvLanguage] = useState([]);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [languageFilter, setLanguageFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize] = useState<number>(5);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [editingCv, setEditingCv] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const debounceSearch = useDebounce(searchQuery, 500);
  // fetchData profile-cv
  const fetchData = async () => {
    try {
      const response = await apiInstance.get("profile-cv", {
        params: {
          _page: currentPage,
          _limit: pageSize,
          status: statusFilter || undefined,
          cvLanguage: languageFilter || undefined,
          q: debounceSearch || undefined,
        },
      });
      setCvData(response.data);

      const totalRecords = parseInt(
        response.headers["x-total-count"] || "0",
        10
      );
      setTotalRecord(totalRecords);
      setTotalPages(Math.ceil(totalRecords / pageSize));
    } catch (error) {
      console.error("Error fetching CV:", error);
      message.error("Failed to load CV data.");
    }
  };
  // render ngon ngu cv
  const fetchCvLanguage = async () => {
    try {
      const response = await apiInstance.get("cv-languages");
      const activeLanguages = response.data.filter(
        (lang: any) => lang.status === "active" || lang.status === true
      );
      setCvLanguage(activeLanguages);
    } catch (error) {
      console.log("Error fetching CV:", error);
      message.error("Failed to load CV language data.");
    }
  };

  useEffect(() => {
    fetchData();
    fetchCvLanguage();
  }, [currentPage, statusFilter, languageFilter, searchQuery, debounceSearch]);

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

  const handleChangePage = (page: number) => {
    setCurrentPage(page);
  };

  const handleDeleteCv = (cvId: number) => {
    Modal.confirm({
      title: "Xác nhận xóa CV",
      content: "Bạn có chắc muốn xóa CV này?",
      okText: "Đồng Ý",
      cancelText: "Hủy Bỏ",
      onOk: async () => {
        try {
          await apiInstance.delete(`profile-cv/${cvId}`);
          message.success("CV deleted successfully!");
          fetchData();
        } catch (error) {
          console.error("Error deleting CV:", error);
          message.error("Failed to delete CV.");
        }
      },
      onCancel: () => {
        console.log("Xóa đã bị hủy.");
      },
    });
  };

  const openEditModal = (cv: any) => {
    setEditingCv(cv);
    setIsModalOpen(true);
  };

  const handleModalOk = async () => {
    try {
      await apiInstance.patch(`profile-cv/${editingCv.id}`, editingCv);
      message.success("CV updated successfully!");
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error updating CV:", error);
      message.error("Failed to update CV.");
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setEditingCv((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleLanguageChange = async (cvId: number, languageCode: string) => {
    try {
      const updatedCvData = cvData.map((cv) =>
        cv.id === cvId ? { ...cv, cvLanguage: languageCode } : cv
      );

      setCvData(updatedCvData);

      await apiInstance.patch(`profile-cv/${cvId}`, {
        cvLanguage: languageCode,
      });

      message.success("CV language updated successfully!");
    } catch (error) {
      console.error("Error updating CV language:", error);
      message.error("Failed to update CV language.");
    }
  };
  return (
    <div className="flex h-screen">
      <MenuAdmin />
      <div className="flex-1 p-3 min-h-screen">
        <div className="p-5">
          <h1 className="text-3xl font-bold mb-4">Quản Lí CV</h1>
          <div className="bg-red-700 w-full h-[1px] mb-4"></div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-end">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm theo chủ sở hữu hoặc tiêu đề..."
              className="border rounded-md p-2 sm:max-w-xs"
            />
            <Select
              value={statusFilter}
              onChange={(value) => setStatusFilter(value)}
              placeholder="Select Status"
              style={{ width: 150, height: 40 }}
              options={[
                { value: "", label: "Tất cả trạng thái" },
                { value: "active", label: "Active" },
                { value: "inactive", label: "Inactive" },
              ]}
            />
            <Select
              value={languageFilter}
              onChange={(value) => setLanguageFilter(value)}
              placeholder="Chọn ngôn ngữ"
              style={{ width: 200, height: 40 }}
              showSearch
              allowClear
              optionFilterProp="label"
              options={[
                { value: "", label: "Tất cả ngôn ngữ" },
                ...cvLanguage.map((lang: any) => ({
                  value: lang.code,
                  label: lang.name,
                })),
              ]}
            />
          </div>

          {/* CV Table */}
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
                    {" "}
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
                {cvData.length > 0 ? (
                  cvData.map((cv, index) => (
                    <tr
                      key={cv.id}
                      className="hover:bg-gray-100 border-t border-gray-200"
                    >
                      <td className="px-4 py-3">{index + 1}</td>
                      <td className="px-4 py-3">{cv.title}</td>
                      <td className="px-4 py-3">
                        <Select
                          value={cv.cvLanguage || ""}
                          onChange={(value) =>
                            handleLanguageChange(cv.id, value)
                          }
                          placeholder="Select Language"
                          style={{ width: 150 }}
                          options={cvLanguage.map((lang: any) => ({
                            value: lang.code,
                            label: lang.name,
                          }))}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <a
                          href={cv.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View PDF
                        </a>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            cv.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {cv.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 space-x-2">
                        <Button onClick={() => openEditModal(cv)}>Sửa</Button>
                        <Button
                          type="dashed"
                          danger
                          onClick={() => handleDeleteCv(cv.id)}
                        >
                          Xóa
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-5 text-gray-500">
                      Không tìm thấy CV nào phù hợp.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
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

          {/* Edit Modal */}
          {editingCv && (
            <Modal
              title="Edit CV"
              open={isModalOpen}
              onOk={handleModalOk}
              onCancel={() => setIsModalOpen(false)}
            >
              <form>
                <label>Tên</label>
                <Input
                  value={editingCv.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="mb-4"
                />
                <label>Ngôn ngữ</label>
                <Select
                  value={editingCv?.cvLanguage || ""}
                  onChange={(value) =>
                    handleInputChange("cvLanguage", { code: value })
                  }
                  showSearch
                  className="mb-4"
                  options={cvLanguage.map((lang: any) => ({
                    value: lang.code,
                    label: lang.name,
                  }))}
                  style={{ width: "100%" }}
                />

                <label>Trạng thái</label>
                <Select
                  value={editingCv.status}
                  onChange={(value) => handleInputChange("status", value)}
                  className="mb-4"
                  options={[
                    { value: "active", label: "Active" },
                    { value: "inactive", label: "Inactive" },
                  ]}
                  style={{ width: "100%" }}
                />
              </form>
            </Modal>
          )}
        </div>
      </div>
    </div>
  );
}
