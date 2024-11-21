import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import { Button, message, Modal, Popconfirm } from "antd";
import {
  deleteRecruiment,
  getAllRecruiments,
  searchRecruitment,
} from "../../services/recruitment.service";
import MenuEnterprise from "../../components/MenuEnterprise";
import { useNavigate, useParams } from "react-router-dom";
import useDebounce from "@/hooks/useDebounce";

export default function RecruitmentNews() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [search, setSearch] = useState<string>("");
  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    // await dispatch(searchRecruitment(e.target.value));
  };

  const debounceSearch = useDebounce(search, 500);

  const recruimentState = useSelector((state: any) => state.jobs.jobsState);
  console.log(recruimentState);

  // useEffect(()=>{
  //   if(id){
  //     dispatch(getByIdRecruitment(Number(id)))
  //   }
  // },[dispatch,id])
  useEffect(() => {
    // dispatch(getAllRecruiments());
    dispatch(searchRecruitment(debounceSearch));
  }, [dispatch, debounceSearch]);

  // xoa va modal xoa
  const handleDelete = async (id: number) => {
    const confirmDelete = async () => {
      try {
        await dispatch(deleteRecruiment(id));
        await dispatch(getAllRecruiments());
        message.success("Tin tuyển dụng đã được xóa thành công!");
      } catch (error) {
        message.error("Xóa tin tuyển dụng thất bại!");
        console.error(error);
      }
    };

    Modal.confirm({
      title: "Xác nhận xóa tin tuyển dụng",
      content: "Bạn có chắc chắn muốn xóa tin tuyển dụng này không?",
      okText: "Xóa",
      cancelText: "Hủy",
      onOk: confirmDelete,
    });
  };

  const handleClick = (id: number) => {
    navigate(`/edit-editRecruitment/${id}`);
  };

  return (
    <>
      <Header />
      <div className="flex">
        <MenuEnterprise />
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
            <div className="relative bg-white w-[982px] ">
              <div className="pt-10 px-10">
                <input
                  value={search}
                  onChange={handleSearch}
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
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recruimentState.map((item: any, index: any) => (
                      <tr key={index}>
                        <td className="px-4 py-4 ">
                          <img
                            onClick={() => handleClick(item.id)}
                            className="pt-6 px-4 w-14 cursor-pointer"
                            src="../src/assets/icons/edit-2.png"
                            alt="Edit"
                          />
                          <br />
                          <img
                            onClick={() => handleDelete(item.id)}
                            className="px-4 w-14 cursor-pointer"
                            src="../src/assets/icons/trash.png"
                            alt="Delete"
                          />
                        </td>
                        <div className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-gray-500 h-5 bg-gray-200 rounded items-center"></span>
                              <span
                                className={`text-xs px-2 py-0.5 rounded ${
                                  item.status === "pending"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-green-100 text-green-700"
                                }`}
                              >
                                {item.status === "pending"
                                  ? "Đang xử lý"
                                  : "Đang hiển thị"}
                              </span>
                            </div>
                            <div className="font-medium text-[14px]">
                              {item.title}
                            </div>
                            <div className="text-sm text-gray-500">
                              {item.description}
                            </div>
                            {/* <div className=" py-4">
                              <div className="flex items-center space-x-2">
                                <img
                                  src={item.flagImage}
                                  alt="Country Flag"
                                  className="w-5 h-5"
                                />
                                <span className="text-sm">{item.address}</span>
                              </div>
                              <div className="text-sm font-bold">
                                - Loại hình: {item.type}
                              </div>
                              <div className="text-sm font-bold">
                                - Cấp bậc: {item.rank}
                              </div>
                              <div className="text-sm font-bold">
                                - Lương: {item.salaryFrom} - {item.salaryTo}{" "}
                                triệu
                              </div>
                              <a
                                href={item.companyUrl}
                                target="_blank"
                                className="text-blue-500 underline text-sm"
                              >
                                Xem công ty
                              </a>
                            </div> */}
                            {/* <div className=" py-4 ">
                              <div className="flex items-center space-x-2">
                                <img
                                  src={item.thumbnail}
                                  alt="Thumbnail"
                                  className="w-16 h-16 rounded"
                                />
                              </div>
                              <div className="text-sm font-bold ">
                                - Kinh nghiệm: {item.experion}
                              </div>
                              <div className="text-sm font-bold ">
                                {" "}
                                - Nghề nghiệp: {item.profession}
                              </div>
                              <div className="text-sm font-bold ">
                                - Thời gian làm việc: {item.workingTime}
                              </div>
                            </div> */}
                            {/* <div className="py-4">
                              <div className="text-sm font-bold">
                                - Yêu cầu: {item.requirement}
                              </div>
                              <div className="text-sm font-bold">
                                - Quyền lợi: {item.interest}
                              </div>
                            </div> */}
                            <button className="bg-red-100 rounded-md w-[110px] h-[30px] text-red-800">
                              Xem CV (20)
                            </button>
                          </div>
                        </div>
                        <td>
                          <div className="flex items-center gap-2">
                            <div>
                              <img
                                src="../src/assets/icons/people.png"
                                alt=""
                              />
                            </div>
                            <div className="text-sm font-bold pt-2">
                              - Lượt ứng tuyển: {item.totalCandidate}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div>
                              <img
                                src="../src/assets/icons/calendar-2.png"
                                alt=""
                              />
                            </div>
                            <div className="text-sm font-bold pt-2">
                              - Ngày tạo:{" "}
                              {new Date(item.createAt).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {/* <div>
                              <img
                                src="../src/assets/icons/calendar-2.png"
                                alt=""
                              />
                            </div> */}
                            {/* <div className="text-sm font-bold pt-2">
                              - Hết hạn:{" "}
                              {new Date(item.expireAt).toLocaleDateString()}
                            </div> */}
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div>
                              <img
                                src="../src/assets/icons/people.png"
                                alt=""
                              />
                            </div>
                            <div className="text-sm font-bold pt-2">
                              - Tổng số ứng viên: {item.totalCandidate}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div>
                              <img
                                src="../src/assets/icons/calendar-2.png"
                                alt=""
                              />
                            </div>
                            <div className="text-sm font-bold pt-2">
                              - Ngày tạo:{" "}
                              {new Date(item.createAt).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {/* <div>
                              <img
                                src="../src/assets/icons/calendar-2.png"
                                alt=""
                              />
                            </div> */}
                            {/* <div className="text-sm font-bold pt-2">
                              - Hết hạn:{" "}
                              {new Date(item.expireAt).toLocaleDateString()}
                            </div> */}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* phan trang */}
                <div className="flex justify-end mb-5">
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
                      <img src="../src/assets/icons/arrow-left.png" alt="" />
                    </div>

                    {/* <!-- Next arrow button --> */}
                    <div className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200  text-xl cursor-pointer">
                      <img src="../src/assets/icons/arrow-right.png" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* modal */}
      </div>

      <Footer />
    </>
  );
}
