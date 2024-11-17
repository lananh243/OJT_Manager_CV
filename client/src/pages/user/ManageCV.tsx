import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "../../config/firebase";
import { useDispatch, useSelector } from "react-redux";
import {
  addNewCv,
  getAllCandidateCv,
} from "../../services/candidateCV.service";

export default function ManageCV() {
  const dispatch = useDispatch();
  let userData = JSON.parse(localStorage.getItem("user") || "");
  const profileCandidateCv = useSelector(
    (state: any) => state.profileCv.profileCvs
  );
  console.log(44444, profileCandidateCv);

  const navigate = useNavigate();
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    dispatch(getAllCandidateCv());
  }, [dispatch]);

  const changeImage = async (e: any) => {
    const selectedImage = e.target.files?.[0];
    if (selectedImage) {
      const nameWithoutExtension = selectedImage.name.replace(/\.[^/.]+$/, "");
      setFileName(nameWithoutExtension);

      try {
        const imageRef = ref(storage, `upload-image/${selectedImage.name}`);
        const snapshot = await uploadBytes(imageRef, selectedImage);
        const url = await getDownloadURL(snapshot.ref);

        const newCvData = {
          idUser: userData.id,
          cv: {
            id: Math.ceil(Math.random() * 100000),
            title: nameWithoutExtension,
            imgCV: url,
            updateDate: `${new Date().toLocaleDateString(
              "vi-VN"
            )} ${new Date().toLocaleTimeString("vi-VN")}`,
            confirmAd: false,
            status: "Pending",
            cvLanguage: {},
          },
        };

        await dispatch(addNewCv(newCvData));
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleManageCVClick = () => {
    navigate("/manage-cv");
  };

  const handlePersonalInfoClick = () => {
    navigate("/changeinfo");
  };

  const handleManageCertificateCandid = () => {
    navigate("/manageCandidate-certificate");
  };
  return (
    <>
      <Header />
      <div className="flex">
        <div className="w-full lg:w-[402px] border-b lg:border-r bg-[#FFFFFF] p-4 lg:p-8">
          <div className="flex items-center gap-4 mb-8">
            <img src="../src/assets/images/Dropdown.png" alt="Profile" />
            <div>
              <h1 className="font-bold text-lg">
                {userData.firstName} {userData.lastName}
              </h1>
              <p className="text-gray-500">{userData.email}</p>
            </div>
          </div>
          <hr />
          <div className="flex flex-col gap-6 mt-7">
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon1.png" alt="Info" />
              <h1
                className="text-gray-900 font-semibold cursor-pointer"
                onClick={handlePersonalInfoClick}
              >
                Thông tin cá nhân
              </h1>
            </div>
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={handleManageCVClick}
            >
              <img src="../src/assets/icons/note-2.png" alt="CV" />
              <h1 className="text-gray-900 font-semibold">Quản lý CV</h1>
            </div>
            <div
              onClick={handleManageCertificateCandid}
              className="flex items-center gap-3"
            >
              <img src="../src/assets/icons/award.png" alt="Schedule" />
              <h1 className="text-gray-900 font-semibold">Quản lý chứng chỉ</h1>
            </div>
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon3.png" alt="Schedule" />
              <h1 className="text-gray-900 font-semibold">Lịch phỏng vấn</h1>
            </div>
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon4.png" alt="Password" />
              <h1 className="text-gray-900 font-semibold">Đổi mật khẩu</h1>
            </div>
          </div>
        </div>

        {/* Div hiển thị CVs */}
        <div className="bg-gray-100 flex flex-col w-full h-auto">
          <div className="flex pt-[32px] px-[24px]">
            <div>
              <h1 className="font-bold">CV đã tải lên</h1>
              <p className="text-gray-500 pt-2">
                Hãy xem và cập nhật CV mới nhất của bạn.
              </p>
            </div>
            <label className="ml-auto mr-14 flex items-center gap-2 bg-red-100 w-[149px] h-12 px-4 rounded-lg cursor-pointer">
              <input type="file" onChange={changeImage} className="hidden" />
              <img src="../src/assets/icons/export.png" alt="" />
              <p className="text-red-700">Tải CV lên</p>
            </label>
          </div>

          {/* Nội dung CV */}
          <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 mt-6">
            {profileCandidateCv.map((info: any) => (
              <div
                key={info.id}
                className="relative w-[299px] h-[210px] rounded-md border mt-6"
              >
                <img src={info.cv.imgCV} alt="" className="w-full rounded-md" />
                <img
                  src="../src/assets/images/Rectangle 139.png"
                  alt=""
                  className="absolute top-0 left-0 w-full rounded-md"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4 border border-transparent rounded-md">
                  <h2 className="text-base font-semibold w-[227px]">
                    {info.cv.title}
                  </h2>
                  <p className="text-xs font-normal">
                    Cập nhật lần cuối {info.cv.updateDate}
                  </p>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-4">
                      <a
                        href="https://f2-vn.joboko.com/202411/13/nguyen-thi-lan-anh_3071692_Joboko_5ef4e67ab5d4fed7_3071692.pdf?s=1731437191&_gl=1*q8izsz*_gcl_aw*R0NMLjE3MzEzOTgzMDYuQ2owS0NRaUE4OGE1QmhEUEFSSXNBRmo1OTVqX3hWbUwtbEwzbjBjTUhNZ0lneFpUempKekRGSHZMbTI5Sk9KRC01MlE1Uzk1cUIxLXpnc2FBaUFGRUFMd193Y0I.*_gcl_au*NzE3MDMxODA4LjE3MzEzOTc4ODI.*_ga*MTUwODA5MDcxNy4xNzMxMzk3ODgy*_ga_4J9J0KMYQD*MTczMTQzNjQ4NC40LjEuMTczMTQzNzE4OS4yMS4wLjA."
                        className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2"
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
                    <button className="h-[24px] w-[24px] rounded-full bg-[#abaaaa] flex justify-center items-center">
                      <img
                        src="../src/assets/images/trash.svg"
                        alt="Trash Icon"
                        className="w-[12px] h-[12px]"
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>{" "}
      <br />
      <br />
      <br />
      <br />
      <Footer />
    </>
  );
}
