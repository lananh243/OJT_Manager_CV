import { useParams } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getDetailCandidate } from "../../services/candidate.service";
import axios from "axios";

export default function CandidateDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const candidateDetail = useSelector(
    (state: any) => state.candidate.candidateDetail
  );

  const [profileCV, setProfileCV] = useState([]);

  const fetchDataCV = async () => {
    try {
      const response = await axios.get("http://localhost:8080/profile-cv");
      setProfileCV(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (id) {
      dispatch(getDetailCandidate(Number(id)));
    }
  }, [dispatch, id]);

  useEffect(() => {
    fetchDataCV();
  }, []);

  if (!candidateDetail) {
    return <p>Loading ...</p>;
  }

  return (
    <div>
      <Header />
      <div className="w-[1270px] h-[204px] m-auto mt-[48px]">
        <div className="flex justify-between">
          <div className="flex gap-6">
            <img
              src={candidateDetail.avatar}
              className="w-[180px] h-[180px] rounded-3xl"
              alt="Candidate Avatar"
            />{" "}
            <div className="w-[269px] h-[169px] p-2">
              <h1 className="text-xl text-[#000000] font-bold">
                {candidateDetail.firstName} {candidateDetail.lastName}
              </h1>
              <div className="mt-2 flex gap-3">
                <p className="text-[#676767] text-base ">
                  {new Date().getFullYear() -
                    parseInt(
                      candidateDetail.dateOfBirth.split("/")[2],
                      10
                    )}{" "}
                  tuổi
                </p>
                <button
                  className={`h-[28px] text-sm rounded-3xl ${
                    candidateDetail.skill === "Full-stack Developer"
                      ? "w-36 bg-[#F0F9FF] text-[#026AA2]"
                      : candidateDetail.skill === "Project Manager"
                      ? "w-32 bg-[#ECFCF3] text-[#027A48]"
                      : candidateDetail.skill === "Font-end Developer"
                      ? "w-36 bg-[#FEF3F2] text-[#B42318]"
                      : candidateDetail.skill === "Tester"
                      ? "w-16 bg-[#FFF6ED] text-[#C4320A]"
                      : "w-32 bg-[#DDDDDD] text-[#676767]"
                  }`}
                >
                  {candidateDetail.skill}
                </button>
              </div>
              <div className="mt-[16px]">
                <div className="flex items-center gap-5">
                  <div className="flex gap-2 items-center">
                    <img
                      src="../src/assets/images/teacher.svg"
                      className="w-[20px] h-[20px]"
                      alt=""
                    />
                    <p className="text-[#2D2C2C] font-semibold text-base">
                      Trình độ :
                    </p>
                  </div>
                  <p className="text-[#676767] text-sm font-normal">
                    {candidateDetail.level}
                  </p>
                </div>
                <div className="flex items-center gap-5 mt-2">
                  <div className="flex gap-2 items-center">
                    <img
                      src="../src/assets/images/archive-book.svg"
                      className="w-[20px] h-[20px]"
                      alt=""
                    />
                    <p className="text-[#2D2C2C] font-semibold text-base">
                      Ngoại ngữ :
                    </p>
                  </div>
                  <p className="text-[#676767] text-sm font-normal">
                    {candidateDetail.foreignLanguage}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <button className="bg-[#AB1F24] w-[180px] h-[40px] text-[#FFFFFF] rounded-md text-sm font-semibold">
              Hẹn lịch phỏng vấn
            </button>
          </div>
        </div>

        <hr className="mt-6" />
        <div className="mt-[24px] flex gap-[12px] items-center">
          <img
            src="../src/assets/images/document-text.png"
            className="w-[24px] h-[24px]"
            alt=""
          />
          <p className="text-xl text-[#2D2C2C] font-semibold">Danh sách CV</p>
        </div>
        {/* <div className="grid grid-cols-4 gap-x-6 mt-6">
          {profileCV.map((info: any) => (
            <div
              key={info.id}
              className="relative w-[299px] h-[210px] rounded-md border"
            >
              <img src={info.bannerUrl} alt="" className="w-full rounded-md" />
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
        </div> */}
      </div>
      <div className="mt-[630px]">
        <Footer />
      </div>
    </div>
  );
}
