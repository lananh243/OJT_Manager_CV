import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllRecruiments, updateRecruitment } from "../../services/recruitment.service";

export default function RecruitmentNews() {
  const dispatch = useDispatch();
  const recruimentState = useSelector((state: any) => state.jobs.jobsState);

  const [selectedRecruitment, setSelectedRecruitment] = useState<any | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    dispatch(getAllRecruiments());
  }, [dispatch]);

  const handleEdit = (item: any) => {
    setSelectedRecruitment(item);
    setIsEditing(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSelectedRecruitment((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    dispatch(updateRecruitment(selectedRecruitment));
    setIsEditing(false);
  };

  return (
    <div>
      {/* Danh sách tin tuyển dụng */}
      <table>
        <thead>
          <tr>
            <th>Tiêu đề</th>
            <th>Chỉnh sửa</th>
          </tr>
        </thead>
        <tbody>
          {recruimentState.map((item: any) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Chỉnh sửa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal chỉnh sửa */}
      {isEditing && selectedRecruitment && (
        <div className="modal">
          <h2>Chỉnh sửa tin tuyển dụng</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <div>
              <label>Tiêu đề</label>
              <input
                type="text"
                name="title"
                value={selectedRecruitment.title}
                onChange={handleInputChange}
                className="border"
              />
            </div>
            <div>
              <label>Địa chỉ</label>
              <input
                type="text"
                name="address"
                value={selectedRecruitment.address}
                onChange={handleInputChange}
                className="border"
              />
            </div>
            <div>
              <label>Giới tính</label>
              <select
                name="gender"
                value={selectedRecruitment.gender}
                onChange={handleInputChange}
                className="border"
              >
                <option value="Không yêu cầu">Không yêu cầu</option>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
            <div>
              <label>Loại hình</label>
              <select
                name="type"
                value={selectedRecruitment.type}
                onChange={handleInputChange}
                className="border"
              >
                <option value="Toàn thời gian">Toàn thời gian</option>
                <option value="Bán thời gian">Bán thời gian</option>
                <option value="Thực tập">Thực tập</option>
              </select>
            </div>
            <div>
              <label>Lương từ</label>
              <input
                type="number"
                name="salaryFrom"
                value={selectedRecruitment.salaryFrom}
                onChange={handleInputChange}
                className="border"
              />
            </div>
            <div>
              <label>Lương đến</label>
              <input
                type="number"
                name="salaryTo"
                value={selectedRecruitment.salaryTo}
                onChange={handleInputChange}
                className="border"
              />
            </div>
            <div>
              <label>Thời gian làm việc</label>
              <input
                type="text"
                name="workingTime"
                value={selectedRecruitment.workingTime}
                onChange={handleInputChange}
                className="border"
              />
            </div>
            <div>
              <label>Yêu cầu</label>
              <textarea
                name="requirement"
                value={selectedRecruitment.requirement}
                // onChange={handleInputChange}
                className="border"
              />
            </div>
            <div>
              <label>Quyền lợi</label>
              <textarea
                name="interest"
                value={selectedRecruitment.interest}
                // onChange={handleInputChange}
                className="border"
              />
            </div>
            <button onClick={handleSubmit} className="bg-blue-500 text-white">
              Lưu thay đổi
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 text-white"
            >
              Hủy
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
