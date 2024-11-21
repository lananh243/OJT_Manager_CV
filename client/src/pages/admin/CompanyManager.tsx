import { useState, useEffect } from "react";
import MenuAdmin from "../../components/MenuAdmin";
import {
  Input,
  Button,
  Modal,
  Upload,
  UploadProps,
  Avatar,
  message,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { Select } from "antd";
import { Search } from "lucide-react";
import type { Enterprises } from "../../interface/enterprises/enterprises";
import apiInstance from "../../api/instance";
import { storage } from "../../config/firebase";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import useDebounce from "@/hooks/useDebounce";
export default function CompanyManager() {
  const [enterprises, setEnterprises] = useState<Enterprises[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [totalPages, setTotalPages] = useState<number>(0); // Thêm biến này để lưu số trang
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [selectedStatus, setSelectedStatus] = useState<string>(""); // chọn lọc trangj thái
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [editingEnterprise, setEditingEnterprise] =
    useState<Enterprises | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const debounceSearch = useDebounce(searchTerm, 500);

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
  const fetchEnterprises = async () => {
    try {
      const response = await apiInstance.get(`enterprises`, {
        params: {
          name_like: debounceSearch,
          status: selectedStatus || undefined,
          _page: currentPage,
          _limit: pageSize,
        },
      });
      setEnterprises(response.data);
      const totalRecords = parseInt(
        response.headers["x-total-count"] || "0",
        10
      );
      setTotalRecord(totalRecords);
      setTotalPages(Math.ceil(totalRecords / pageSize));
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchEnterprises();
  }, [searchTerm, currentPage, selectedStatus, debounceSearch]);

  // handle edit
  const handleEdit = (enterprise: Enterprises) => {
    setEditingEnterprise(enterprise);
    setIsModalOpen(true);
  };
  const handleSave = async () => {
    try {
      if (editingEnterprise) {
        await apiInstance.put(
          `enterprises/${editingEnterprise.id}`,
          editingEnterprise
        );
        message.success("Enterprise updated successfully!");
        fetchEnterprises();
        setIsModalOpen(false);
        setEditingEnterprise(null);
      }
    } catch (error) {
      console.log(error);
      message.error("Failed to update enterprise.");
    }
  };
  const handleModalChange = (field: keyof Enterprises, value: any) => {
    setEditingEnterprise((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  const showModal = (enterpriseId: number) => {
    Modal.confirm({
      title: "Xác nhận xóa doanh nghiệp",
      content: "Bạn có chắc muốn xóa doanh nghiệp này?",
      okText: "Đồng Ý",
      cancelText: "Hủy Bỏ",
      onOk: async () => {
        try {
          await apiInstance.delete(`enterprises/${enterpriseId}`);
          message.success("Doanh nghiệp đã được xóa thành công!");
          fetchEnterprises(); // Làm mới danh sách
        } catch (error) {
          console.error(error);
          message.error("Xóa doanh nghiệp thất bại!");
        }
      },
      onCancel: () => {
        console.log("Đã Hủy");
      },
    });
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const [file, setFile] = useState<File | null>(null);
  const [uploadProcess, setUploadProcess] = useState<number>(0);
  const [filePrev, setFilePrev] = useState<string>("");

  const handleChangeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFilePrev(URL.createObjectURL(selectedFile));
    }
  };
  const handleUpLoad = () => {
    if (!file) {
      return;
    }
    const storageRef = ref(storage, `enterprises/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProcess(progress);
      },
      (error) => {
        console.error("Upload error: ", error);
        message.error("Upload failed.");
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          handleModalChange("bannerUrl", url);
          message.success("Image uploaded successfully!");
          setFile(null); // Clear file after successful upload
        } catch (error) {
          console.error("Failed to get download URL:", error);
        }
      }
    );
  };
  return (
    <div className="flex">
      {/* Sidebar */}

      <MenuAdmin></MenuAdmin>
      {/* Main Content */}
      <div className="flex-1 p-8  min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Danh sách Doanh nghiệp</h1>
        <div className="bg-red-700 w-full h-[1px]"></div>
        <br />
        <div className="flex items-center justify-end mb-4 gap-2">
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg w-[250px] max-w-md h-10"
            placeholder="Tìm kiếm..."
          />
          <Select
            placeholder="Chọn trạng thái"
            style={{ width: 150 }}
            className="h-10"
            value={selectedStatus}
            onChange={(value) => setSelectedStatus(value)}
            options={[
              { value: "", label: "Tất cả trạng thái" },
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
              { value: "pending", label: "Pending" },
            ]}
          />
        </div>

        {/* Table displaying enterprise users */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg border border-gray-200">
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                <th className="px-4 py-3 text-left font-semibold w-[100px]">
                  STT
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  Hình ảnh
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Tên
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Chủ sở hữu
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Quy mô
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Lĩnh vực
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Địa chỉ
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Trạng thái
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Hành động
                </th>
              </tr>
            </thead>
            <tbody>
              {enterprises.length > 0 ? (
                enterprises.map((enterprise, index) => (
                  <tr key={enterprise.id} className="border-t border-gray-200">
                    <td className="px-4 py-4 text-gray-900">{index + 1}</td>
                    <td className="px-4 py-4 text-gray-900">
                      <Avatar
                        size={60}
                        src={
                          enterprise.bannerUrl ||
                          "https://via.placeholder.com/60"
                        }
                      />
                    </td>
                    <td className="px-4 py-4 text-gray-900">
                      {enterprise.name}
                    </td>
                    <td className="px-4 py-4">Nguyen Van A</td>
                    <td className="px-4 py-4 font-semibold">
                      {enterprise.companySize}
                    </td>
                    <td className="px-4 py-4 text-gray-900">
                      {enterprise.industry}
                    </td>
                    <td className="px-4 py-4 text-gray-900">
                      {enterprise.address}
                    </td>
                    <td className="px-4 py-4 text-gray-900">
                      <Select
                        value={enterprise.status}
                        placeholder="Trạng thái"
                        style={{ width: 150 }}
                        className="h-10"
                        options={[
                          { value: "pending", label: "Pending" },
                          { value: "active", label: "Active" },
                          { value: "inactive", label: "Inactive" },
                        ]}
                        onChange={async (value) => {
                          try {
                            await apiInstance.put(
                              `enterprises/${enterprise.id}`,
                              {
                                ...enterprise,
                                status: value,
                              }
                            );
                            message.success(
                              `Trạng thái của "${enterprise.name}" đã được cập nhật!`
                            );
                            fetchEnterprises(); // Làm mới danh sách
                          } catch (error) {
                            console.error(error);
                            message.error("Cập nhật trạng thái thất bại!");
                          }
                        }}
                      />
                    </td>
                    <td className="px-4 py-4 space-x-2">
                      <Button onClick={() => handleEdit(enterprise)}>
                        Sửa
                      </Button>
                      <Button
                        type="dashed"
                        danger
                        onClick={() => showModal(enterprise.id)}
                      >
                        Xóa
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-4 text-gray-900 text-center"
                  >
                    Không có doanh nghiệp nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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
          {/* Modal sửa */}

          <Modal
            title="Chỉnh sửa doanh nghiệp"
            open={isModalOpen}
            onOk={handleSave}
            onCancel={handleCancel}
          >
            <form>
              {/* Image */}
              <label>Hình ảnh</label>
              <div className="mb-4">
                {filePrev || editingEnterprise?.bannerUrl ? (
                  <Avatar
                    size={90}
                    src={filePrev || editingEnterprise?.bannerUrl}
                    className="mb-2"
                  />
                ) : (
                  <Avatar size={90} src="https://via.placeholder.com/90" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleChangeFile}
                  className="mt-2 file:hidden bg-white text-black cursor-pointer"
                />

                <Button
                  className="mt-2"
                  onClick={handleUpLoad}
                  disabled={!file}
                  type="primary"
                >
                  Upload Image
                </Button>
                {uploadProcess > 0 && (
                  <p>Upload Progress: {Math.round(uploadProcess)}%</p>
                )}
              </div>

              {/* Name */}
              <label>Tên</label>
              <Input
                value={editingEnterprise?.name || ""}
                onChange={(e) => handleModalChange("name", e.target.value)}
                className="mb-4"
              />

              <label>Quy mô</label>
              <Input
                value={editingEnterprise?.companySize || ""}
                onChange={(e) =>
                  handleModalChange("companySize", e.target.value)
                }
                className="mb-4"
              />

              <label>Lĩnh vực</label>
              <Input
                value={editingEnterprise?.industry || ""}
                onChange={(e) => handleModalChange("industry", e.target.value)}
                className="mb-4"
              />

              <label>Địa chỉ</label>
              <Input
                value={editingEnterprise?.address || ""}
                onChange={(e) => handleModalChange("address", e.target.value)}
                className="mb-4"
              />

              <label>Trạng thái</label>
              <Select
                value={editingEnterprise?.status}
                onChange={(value) => handleModalChange("status", value)}
                className="mb-4"
                options={[
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                  { value: "pending", label: "Pending" },
                ]}
                style={{ width: "100%" }}
              />
            </form>
          </Modal>
        </div>
      </div>
    </div>
  );
}
