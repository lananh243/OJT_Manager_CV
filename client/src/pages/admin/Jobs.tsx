import React, { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin";
// import axios from "axios";
import type { Job } from "src/interface/user/JobList";

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]); // State to store job data
  const [loading, setLoading] = useState<boolean>(true); // Loading state
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5; // Số việc làm hiển thị mỗi trang
  // Khởi tạo state để theo dõi hướng sắp xếp
  const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(
    null
  );
  // xóa
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<Job | null>(null);
  const [openDetail, setOpenDetail] = useState(false);

  // tìm kiếm
  const [searchTerm, setSearchTerm] = useState<string>(""); // State để lưu từ khóa tìm kiếm

  // sửa jobs
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); // Kiểm tra trạng thái mở modal sửa
  const [jobToEdit, setJobToEdit] = useState<Job | null>(null); // Lưu trữ công việc đang được sửa
  // Khởi tạo state cho formData dựa trên interface Job
  const [formData, setFormData] = useState<Job>({
    id: 0,
    enterpiseId: 0,
    title: "",
    positionEmployee: [],
    description: "",
    address: "",
    gender: "",
    totalCandidate: 0,
    type: "",
    rank: "",
    salaryFrom: 0,
    salaryTo: 0,
    companyUrl: "",
    thumbnail: "",
    flagImage: "",
    experion: "",
    profession: "",
    workingTime: "",
    requirement: "",
    interest: "",
    createAt: "",
    expireAt: "",
    status: "",
  });

  // Cập nhật formData trong hàm handleFormChange
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "salaryFrom" || name === "salaryTo" ? Number(value) : value,
    }));
  };

  // Fetch jobs from API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("http://localhost:8080/jobs");
        if (!response.ok) {
          throw new Error("Failed to fetch jobs");
        }
        const data = await response.json();
        setJobs(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Render Loading State
  if (loading) {
    return <div>Loading...</div>;
  }

  // Tính toán phân trang
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  // Sắp xếp các việc làm theo hướng sắp xếp hiện tại và cắt ra các việc làm cho trang hiện tại
  // const currentJobs = [...filteredJobs]
  //   .sort((a, b) => {
  //     if (sortDirection === "asc") {
  //       return a.salaryFrom - b.salaryFrom;
  //     } else if (sortDirection === "desc") {
  //       return b.salaryFrom - a.salaryFrom;
  //     }
  //     return 0;
  //   })
  //   .slice(indexOfFirstJob, indexOfLastJob);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // sắp xếp
  // Xử lý khi người dùng thay đổi hướng sắp xếp
  const handleSortChange = (direction: "asc" | "desc") => {
    setSortDirection(direction);
  };

  // xóa jobs
  const openDeleteModal = (job: Job) => {
    setUserToDelete(job);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setUserToDelete(null);
    setIsDeleteModalOpen(false);
  };

  // mở detail
  const openDetailForm = (job: Job) => {
    setJobToEdit(job);
    setOpenDetail(true);
  };
  // đóng detail
  const close = () => {
    setOpenDetail(false);
  };

  const confirmDeleteUser = async () => {
    try {
      // Gọi API để xóa người dùng
      await fetch(`http://localhost:8080/jobs/${userToDelete?.id}`, {
        method: "DELETE",
      });
      // Cập nhật lại danh sách việc làm
      const response = await fetch("http://localhost:8080/jobs");
      const data = await response.json();
      setJobs(data);
      closeDeleteModal();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // sửa jobs
  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:8080/jobs/${jobToEdit?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...jobToEdit, ...formData }), // Gửi dữ liệu theo cấu trúc Job
      });
      // Cập nhật danh sách việc làm sau khi sửa thành công
      const response = await fetch("http://localhost:8080/jobs");
      const data = await response.json();
      setJobs(data);
      setIsEditModalOpen(false);
    } catch (error) {
      console.error("Error editing job:", error);
    }
  };

  const openEditModal = (job: Job) => {
    setJobToEdit(job);
    setFormData(job); // Cập nhật formData với thông tin của công việc
    setIsEditModalOpen(true);
  };

  // tìm kiếm
  const filteredJobs = jobs.filter((job) =>
    job.profession.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const currentJobs = [...filteredJobs]
    .sort((a, b) => {
      if (sortDirection === "asc") {
        return a.salaryFrom - b.salaryFrom;
      } else if (sortDirection === "desc") {
        return b.salaryFrom - a.salaryFrom;
      }
      return 0;
    })
    .slice(indexOfFirstJob, indexOfLastJob);

  return (
    <div className="flex">
      <div>
        <MenuAdmin />
      </div>

      <div className="w-screen">
        <br />
        <div className="p-7">
          <div>
            <h1 className="text-3xl font-bold mb-4">Quản lí việc làm</h1>
            <div className="bg-red-700 w-full h-[1px]"></div>
            <br />
            <div className="flex justify-end gap-[20px]">
              {/* tìm kiếm việc làm theo nghề nghiệp */}
              <input
                type="text"
                placeholder="Tìm kiếm ..."
                className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-[190px] h-[40px]"
                value={searchTerm} // Gắn giá trị từ state
                onChange={(e) => setSearchTerm(e.target.value)} // Cập nhật state khi người dùng nhập
              />

              {/* sắp xếp theo mức lương */}
              <select
                className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-2 h-[40px]"
                onChange={(e) =>
                  handleSortChange(e.target.value as "asc" | "desc")
                }
              >
                <option value="">Sắp xếp</option>
                <option value="asc">Tăng dần</option>
                <option value="desc">Giảm dần</option>
              </select>
            </div>
          </div>
          {/* <div className="bg-red-700 w-full h-[1px]"></div> */}
          <br />
          <table
            border={1}
            className="border border-1 w-full shadow-md rounded-lg border-gray-200"
          >
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                <td className="px-4 py-3 font-semibold text-[#AB1F24] text-center ">
                  STT
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Tiêu đề
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Mức lương
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Nghề nghiệp
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Thời gian làm việc
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Yêu cầu
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Trạng thái
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Hành động
                </td>
              </tr>
            </thead>
            <tbody>
              {currentJobs.map((job, index) => (
                <tr
                  key={job.id}
                  className=" border-t border-gray-200 hover:bg-gray-100 "
                >
                  <td className=" text-center">{index + 1}</td>
                  <td className="px-4 py-4 text-gray-900">{job.title}</td>
                  <td className="px-4 py-4 text-gray-900">
                    {job.salaryFrom} - {job.salaryTo} USD
                  </td>
                  <td className="px-4 py-4 text-gray-900">{job.profession}</td>
                  <td className="px-4 py-4 text-gray-900">{job.workingTime}</td>
                  <td className="px-4 py-4 text-gray-900">{job.requirement}</td>
                  <td className="px-4 py-4 text-gray-900">{job.status}</td>
                  <td className="flex gap-[10px] text-gray-900">
                    <button
                      onClick={() => openEditModal(job)} // Gọi hàm mở modal sửa
                      className="rounded p-3 bg-red-700 text-white w-[80px] h-[40px]"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => openDeleteModal(job)}
                      className="rounded p-3 bg-red-100 w-[80px] h-[40px]"
                    >
                      Xóa
                    </button>
                    <button
                      onClick={() => openDetailForm(job)}
                      className="rounded p-3 bg-gray-200 w-[100px] h-[40px]"
                    >
                      Xem
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-center mt-4">
            {Array.from(
              { length: Math.ceil(filteredJobs.length / jobsPerPage) },
              (_, index) => (
                <button
                  key={index}
                  onClick={() => handlePageChange(index + 1)}
                  className={`px-3 py-1 mx-1 ${
                    index + 1 === currentPage
                      ? "bg-red-600 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {index + 1}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Modal xác nhận xóa */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Xác nhận xóa người dùng</h2>
            <p className="mb-4">
              Bạn có chắc chắn muốn xóa người dùng {userToDelete?.title}?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                Hủy
              </button>
              <button
                onClick={confirmDeleteUser}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal sửa công việc */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">Sửa Công Việc</h2>
            <form onSubmit={handleEdit} className="grid grid-cols-2 gap-4">
              <div className="mb-4">
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700"
                >
                  Tiêu đề
                </label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="salaryFrom"
                  className="block text-sm font-medium text-gray-700"
                >
                  Mức lương từ
                </label>
                <input
                  id="salaryFrom"
                  type="number"
                  name="salaryFrom"
                  value={formData.salaryFrom}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="salaryTo"
                  className="block text-sm font-medium text-gray-700"
                >
                  Mức lương đến
                </label>
                <input
                  id="salaryTo"
                  type="number"
                  name="salaryTo"
                  value={formData.salaryTo}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="profession"
                  className="block text-sm font-medium text-gray-700"
                >
                  Nghề nghiệp
                </label>
                <input
                  id="profession"
                  type="text"
                  name="profession"
                  value={formData.profession}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="workingTime"
                  className="block text-sm font-medium text-gray-700"
                >
                  Thời gian làm việc
                </label>
                <input
                  id="workingTime"
                  type="text"
                  name="workingTime"
                  value={formData.workingTime}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="requirement"
                  className="block text-sm font-medium text-gray-700"
                >
                  Yêu cầu
                </label>
                <input
                  id="requirement"
                  type="text"
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700"
                >
                  Mô tả
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  // onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700"
                >
                  Địa chỉ
                </label>
                <input
                  id="address"
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700"
                >
                  Trạng thái
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                >
                  <option value="">Chọn trạng thái</option>
                  {/* <option value="active">active</option> */}
                  <option value="approved">approved</option>
                  <option value="pending">pending</option>
                </select>
              </div>
              <div className="mb-4">
                <label
                  htmlFor="totalCandidate"
                  className="block text-sm font-medium text-gray-700"
                >
                  Tổng số ứng viên
                </label>
                <input
                  id="totalCandidate"
                  type="number"
                  name="totalCandidate"
                  value={formData.totalCandidate}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  required
                />
              </div>
              <div className="col-span-2 flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Sửa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* xem chỉ tiết jobs */}
      {/* Modal xem chi tiết công việc */}
      {openDetail && jobToEdit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">Chi tiết Công Việc</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Tiêu đề
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.title}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Mức lương từ
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.salaryFrom}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Mức lương đến
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.salaryTo}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Nghề nghiệp
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.profession}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Thời gian làm việc
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.workingTime}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Yêu cầu
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.requirement}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Mô tả
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.description}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Địa chỉ
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.address}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Trạng thái
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.status}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Tổng số ứng viên
                </label>
                <div className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                  {jobToEdit.totalCandidate}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={close}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
