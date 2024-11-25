import Header from "@/components/Header";
import MenuEnterprise from "@/components/MenuEnterprise";
import { Company } from "@/interface/company/Company";
import { Job } from "@/interface/job/job";
import { getAllCompanies } from "@/services/companies.service";
import { addDataRecruitment } from "@/services/job.service";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function AddRecruitment() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [image, setImage] = useState<string>("");
  console.log(image);

  console.log(11111, id);

  const [formData, setFormData] = useState({
    currency: "",
    gender: "",
    type: "",
  });
  const level = ["Fresher", "Junior", "Middle", "Senior"];
  const dispatch = useDispatch();
  const companies = useSelector((state: any) => state.companies.companies);
  const companyFound = companies.find(
    (company: Company) => company.id === Number(id)
  );
  console.log(44444, companyFound);

  console.log(1111111, companies);

  const [addRecruitment, setAddRecruitment] = useState<Job>({
    id: 0,
    companyId:0,
    enterpise: {},
    title: "",
    positionEmployee: [],
    description: "",
    address: "",
    gender: "",
    type: "",
    currency: "",
    rank: "",
    numberPeople: 0,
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
    updateAt: "",
    expireAt: "",
    status: "",
  });

  const handleSubmit = async () => {
    const newRecruitment = {
      enterpise: companyFound,
      companyId:Number(id),
      title: addRecruitment.title,
      positionEmployee: addRecruitment.positionEmployee,
      description: addRecruitment.description,
      address: addRecruitment.address,
      gender: formData.gender,
      type: formData.type,
      currency: formData.currency,
      rank: addRecruitment.rank,
      numberPeople: addRecruitment.numberPeople,
      salaryFrom: addRecruitment.salaryFrom,
      salaryTo: addRecruitment.salaryTo,
      companyUrl: addRecruitment.companyUrl,
      thumbnail: image,
      flagImage: addRecruitment.flagImage,
      profession: addRecruitment.profession,
      workingTime: addRecruitment.workingTime,
      requirement: addRecruitment.requirement,
      interest: addRecruitment.interest,
      createAt: new Date(),
      updateAt: addRecruitment.updateAt,
      expireAt: addRecruitment.expireAt,
      status: "pending",
    };
    await dispatch(addDataRecruitment(newRecruitment));
    alert("Them thanh cong!");
    navigate(`/recruitmentNew/${id}`);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddRecruitment({
      ...addRecruitment,
      [name]: value,
    });
  };
  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleUpdate = (event: any, level: any) => {
    if (event.target.checked) {
      addRecruitment.positionEmployee.push(level);
    } else {
      addRecruitment.positionEmployee = addRecruitment.positionEmployee.filter(
        (item: any) => item != level
      );
    }
  };
  useEffect(() => {
    dispatch(getAllCompanies());
  }, [dispatch]);

  const handleUploadChange = (e: any) => {
    setImage(e.target.files[0].name);
  };
  return (
    <>
      <Header />
      <div className="flex gap-5">
        <MenuEnterprise />
        <div className="flex-1 bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Thêm tin tuyển dụng
          </h2>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tiêu đề
                </label>
                <input
                  type="text"
                  name="title"
                  onChange={handleChange}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Loại tiền tệ
                </label>
                <select
                  onChange={handleSelect}
                  name="currency"
                  value={formData.currency}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                >
                  <option>USD</option>
                  <option>VND</option>
                  <option>Man</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Chức danh
                </label>
                <input
                  type="text"
                  name="rank"
                  onChange={handleChange}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Địa chỉ
                </label>
                <input
                  type="text"
                  name="address"
                  onChange={handleChange}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Số người cần tuyển
                </label>
                <input
                  type="number"
                  name="numberPeople"
                  onChange={handleChange}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                  Kinh nghiệm
                </label>
                {level.map((items: any) => (
                  <>
                    <input
                      type="checkbox"
                      name="positionEmployee"
                      value={items}
                      onChange={() => handleUpdate(event, items)}
                    />
                    {items}
                  </>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Giới tính
                </label>
                <select
                  onChange={handleSelect}
                  name="gender"
                  value={formData.gender}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                >
                  <option>Không yêu cầu</option>
                  <option>Nam </option>
                  <option>Nữ</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Loại hình
                </label>
                <select
                  onChange={handleSelect}
                  name="type"
                  value={formData.type}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                >
                  <option>Toàn thời gian</option>
                  <option>Bán thời gian</option>
                  <option>Hợp đồng</option>
                  <option>Tự do</option>
                  <option>Tạm thời</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lương từ
                </label>
                <input
                  type="number"
                  name="salaryFrom"
                  onChange={handleChange}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lương đến
                </label>
                <input
                  onChange={handleChange}
                  type="number"
                  name="salaryTo"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Thời gian làm việc
              </label>
              <input
                type="text"
                name="workingTime"
                onChange={handleChange}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Thời gian hết hạn
              </label>
              <input
                onChange={handleChange}
                type="date"
                name="expireAt"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mô tả
              </label>
              <input
                onChange={handleChange}
                type="text"
                name="description"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Yêu cầu
              </label>
              <input
                onChange={handleChange}
                type="text"
                name="requirement"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quyền lợi
              </label>
              <input
                onChange={handleChange}
                type="text"
                name="interest"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hình ảnh
              </label>
              <input
                onChange={handleUploadChange}
                type="file"
                name="thumbnail"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition"
              >
                Lưu thay đổi
              </button>
              <button className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition">
                Hủy
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
