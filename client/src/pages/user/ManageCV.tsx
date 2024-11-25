import { useEffect, useState } from "react";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "../../config/firebase";
import { useDispatch, useSelector } from "react-redux";
import {
  addNewCv,
  deleteCv,
  getAllCandidateCv,
} from "../../services/cv.service";
import MenuCandidate from "@/components/MenuCandidate";
import { Flex, Input, message, Modal, Select } from "antd";
import { getAllCvLanguage } from "@/api/cvLanguageApi";

export default function ManageCV() {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const profileCandidateCv = useSelector(
    (state: any) => state.profileCv.profileCvs
  );

  useEffect(() => {
    dispatch(getAllCandidateCv());
  }, [dispatch]);

  const [image, setImage] = useState(
    "https://vnsteelthanglong.vn/core/img/default_image.png"
  );
  const changeImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    let selectedImage = e.target.files?.[0];
    if (selectedImage) {
      const imageRef = ref(storage, `upload-image/${selectedImage.name}`);
      uploadBytes(imageRef, selectedImage).then((snapshot) => {
        getDownloadURL(snapshot.ref).then((url) => {
          setImage(url);
        });
      });
    }
  };

  const [cvLanguage, setCvLanguage] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const fetchDataCvLanguage = async () => {
    try {
      const response = await getAllCvLanguage();

      const languageOptions = response.data.map((language: any) => ({
        value: language.name,
        label: language.name,
      }));
      setCvLanguage(languageOptions);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataCvLanguage();
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCreate = async () => {
    if (!title.trim()) {
      setError("Tiêu đề CV không được để trống.");
      return;
    }

    const newCv: any = {
      idUser: userData.id,
      title: title,
      bannerUrl: image,
      createdAt: new Date(),
      cvLanguage: selectedLanguage,
      status: "pending",
      updateAt: new Date(),
      isMainCV: true,
    };

    try {
      await dispatch(addNewCv(newCv));
      message.success("Thêm mới CV thành công !!");

      setTitle("");
      setSelectedLanguage("");
      setImage("https://vnsteelthanglong.vn/core/img/default_image.png");
      setError("");
    } catch (error) {
      console.log(error);
    }

    handleOk();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setError("");
  };

  // Modal xóa
  const [isModalOpenDelete, setIsModalOpenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const showModalDelete = (id: number) => {
    setSelectedId(id);
    setIsModalOpenDelete(true);
  };

  const handleAgree = () => {
    if (selectedId !== null) {
      dispatch(deleteCv(selectedId));
    }
    setIsModalOpenDelete(false);
  };

  const handleClose = () => {
    setIsModalOpenDelete(false);
    setSelectedId(null);
  };
  return (
    <>
      <div className="flex">
        <MenuCandidate />
        {/* Div hiển thị CVs */}
        <div className="bg-gray-100 flex flex-col w-full h-screen">
          <div className="flex pt-[32px] px-[24px]">
            <div>
              <h1 className="font-bold text-lg text-[#2D2C2C]">
                CV đã tải lên
              </h1>
              <p className="text-gray-500 pt-2">
                Hãy xem và cập nhật CV mới nhất của bạn.
              </p>
            </div>
            <div
              onClick={showModal}
              className="ml-auto mr-14 flex items-center gap-2 bg-red-100 w-[149px] h-12 px-4 rounded-lg cursor-pointer"
            >
              <img src="../src/assets/icons/export.png" alt="" />
              <p className="text-red-700">Tải CV lên</p>
            </div>
          </div>

          {/* Nội dung CV */}
          <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 mt-6">
            {profileCandidateCv.map((info: any) => (
              <div
                key={info.id}
                className="relative w-[299px] h-[210px] rounded-md border mt-6"
              >
                <img
                  src={info.bannerUrl}
                  alt=""
                  className="w-full rounded-md"
                />
                <img
                  src="../src/assets/images/Rectangle 139.png"
                  alt=""
                  className="absolute top-0 left-0 w-full rounded-md"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4 border border-transparent rounded-md">
                  <h2 className="text-base font-semibold w-[227px]">
                    {info.title}
                  </h2>
                  <p className="text-xs font-normal">
                    Cập nhật lần cuối {info.updateAt}
                  </p>
                  <div className="flex justify-between items-center mt-3">
                    <div className="flex gap-4">
                      <a
                        href="https://f2-vn.joboko.com/202411/13/nguyen-thi-lan-anh_3071692_Joboko_5ef4e67ab5d4fed7_3071692.pdf?s=1731437191&_gl=1*q8izsz*_gcl_aw*R0NMLjE3MzEzOTgzMDYuQ2owS0NRaUE4OGE1QmhEUEFSSXNBRmo1OTVqX3hWbUwtbEwzbjBjTUhNZ0lneFpUempKekRGSHZMbTI5Sk9KRC01MlE1Uzk1cUIxLXpnc2FBaUFGRUFMd193Y0I.*_gcl_au*NzE3MDMxODA4LjE3MzEzOTc4ODI.*_ga*MTUwODA5MDcxNy4xNzMxMzk3ODgy*_ga_4J9J0KMYQD*MTczMTQzNjQ4NC40LjEuMTczMTQzNzE4OS4yMS4wLjA."
                        className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src="../src/assets/images/eye.svg"
                          alt="Eye Icon"
                          className="w-4 h-4"
                        />
                        <span className="text-xs">Xem CV</span>
                      </a>

                      <a
                        href="https://f2-vn.joboko.com/202411/13/nguyen-thi-lan-anh_3071692_Joboko_5ef4e67ab5d4fed7_3071692.pdf?s=1731437191&_gl=1*q8izsz*_gcl_aw*R0NMLjE3MzEzOTgzMDYuQ2owS0NRaUE4OGE1QmhEUEFSSXNBRmo1OTVqX3hWbUwtbEwzbjBjTUhNZ0lneFpUempKekRGSHZMbTI5Sk9KRC01MlE1Uzk1cUIxLXpnc2FBaUFGRUFMd193Y0I.*_gcl_au*NzE3MDMxODA4LjE3MzEzOTc4ODI.*_ga*MTUwODA5MDcxNy4xNzMxMzk3ODgy*_ga_4J9J0KMYQD*MTczMTQzNjQ4NC40LjEuMTczMTQzNzE4OS4yMS4wLjA."
                        className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <svg
                          width="16"
                          height="16"
                          fill="white"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                            stroke="white"
                          />
                          <path
                            d="M5.93945 7.46C5.73445 7.46 5.56445 7.29 5.56445 7.085V2C5.56445 1.795 5.73445 1.625 5.93945 1.625C6.14445 1.625 6.31445 1.795 6.31445 2V7.085C6.31445 7.29 6.14445 7.46 5.93945 7.46Z"
                            fill="white"
                          />
                          <path
                            d="M6 10.465C3.425 10.465 1.625 8.665 1.625 6.09C1.625 5.885 1.795 5.715 2 5.715C2.205 5.715 2.375 5.885 2.375 6.09C2.375 8.225 3.865 9.715 6 9.715C8.135 9.715 9.625 8.225 9.625 6.09C9.625 5.885 9.795 5.715 10 5.715C10.205 5.715 10.375 5.885 10.375 6.09C10.375 8.665 8.575 10.465 6 10.465Z"
                            fill="white"
                          />
                        </svg>
                        <span className="text-xs">Tải xuống</span>
                      </a>
                    </div>
                    <button
                      onClick={() => showModalDelete(info.id)}
                      className="h-[24px] w-[24px] rounded-full bg-[#abaaaa] flex justify-center items-center"
                    >
                      <img
                        src="../src/assets/images/trash.svg"
                        alt="Trash Icon"
                        className="w-[12px] h-[12px]"
                      />
                    </button>
                  </div>

                  <div className="flex justify-center mt-3">
                    <button
                      className={`-mb-5 w-36 h-[28px] rounded-2xl ${
                        info.status === "approved"
                          ? "bg-green-400"
                          : "bg-red-400"
                      }`}
                      disabled={info.status === "approved"}
                    >
                      {info.status === "approved"
                        ? "Đã duyệt"
                        : "Đang chờ duyệt"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Modal
        title="Tạo CV Mới"
        open={isModalOpen}
        onOk={handleCreate}
        onCancel={handleCancel}
        okText="Tạo"
        cancelText="Hủy"
      >
        <div>
          <div>
            <b>Ngôn ngữ</b>

            <Flex className="mt-4">
              <Select
                placeholder="Chọn ngôn ngữ"
                style={{ flex: 1 }}
                options={cvLanguage}
                value={selectedLanguage}
                onChange={(value) => setSelectedLanguage(value)}
              />
            </Flex>
          </div>
          <div className="mt-4">
            <b>Tiêu đề CV</b>
            <Input
              className="mt-4"
              placeholder="Nhập tiêu đề"
              value={title}
              onChange={(e: any) => setTitle(e.target.value)}
            />
            {error && (
              <div style={{ color: "red", marginTop: "8px" }}>{error}</div>
            )}
          </div>
          <img src={image} alt="" className="w-24 h-16 mt-4" />
          <div className="mt-3">
            <b>File PDF</b>
            <br />
            <input className="mt-4" type="file" onChange={changeImage} />
          </div>
        </div>
      </Modal>

      {/* Modal Xóa cv Tải lên  */}

      <Modal
        title="Xóa CV"
        open={isModalOpenDelete}
        onOk={handleAgree}
        onCancel={handleClose}
        okText="Đồng ý"
        cancelText="Hủy"
      >
        <p>Bạn có chắc chắn muốn CV này không?</p>
      </Modal>
    </>
  );
}
