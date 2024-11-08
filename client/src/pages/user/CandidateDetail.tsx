import Footer from "../../components/Footer";
import Header from "../../components/Header";

export default function CandidateDetail() {
  return (
    <div>
      <Header />
      <div className="w-[1270px] h-[204px] m-auto mt-[48px]">
        <div className="flex justify-between">
          <div className="flex gap-6">
            <img
              src="../src/assets/images/avata-detail.png"
              className="w-[180px] h-[180px]"
              alt="Candidate Avatar"
            />{" "}
            <div className="w-[269px] h-[169px] p-2">
              <h1 className="text-xl text-[#000000] font-bold">
                Nguyễn Hồng Thái
              </h1>
              <div className="mt-2 flex gap-3">
                <p className="text-[#676767] text-base ">24 tuổi</p>
                <button className="w-32 h-[22px] bg-[#FEF3F2] rounded-xl text-xs text-[#B42318]">
                  Font-end developer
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
                  <p className="text-[#676767] text-sm font-normal">Junior</p>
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
                    IELTS 7.0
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
        <div className="flex gap-[26px] mt-[24px]">
          <div className="relative w-[299px] h-[210px]">
            <img
              src="../src/assets/images/CV1.jpg"
              alt=""
              className="w-full rounded-md"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded-md"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
          <div className="relative w-[299px] h-[210px] rounded">
            <img
              src="../src/assets/images/CV2.png"
              alt=""
              className="w-full rounded"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý. PDF
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
          <div className="relative w-[299px] h-[210px] rounded">
            <img
              src="../src/assets/images/CV3.png"
              alt=""
              className="w-full rounded"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý. PDF
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
          <div className="relative w-[299px] h-[210px] rounded">
            <img
              src="../src/assets/images/CV3.png"
              alt=""
              className="w-full rounded"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý. PDF
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
        </div>

        <div className="flex gap-[26px] pt-[38px]">
          <div className="relative w-[299px] h-[210px] rounded">
            <img
              src="../src/assets/images/CV2.png"
              alt=""
              className="w-full rounded"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý. PDF
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
          <div className="relative w-[299px] h-[210px] rounded">
            <img
              src="../src/assets/images/CV3.png"
              alt=""
              className="w-full rounded"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý. PDF
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
          <div className="relative w-[299px] h-[210px]">
            <img
              src="../src/assets/images/CV1.jpg"
              alt=""
              className="w-full rounded-md"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded-md"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
          <div className="relative w-[299px] h-[210px]">
            <img
              src="../src/assets/images/CV1.jpg"
              alt=""
              className="w-full rounded-md"
            />
            <img
              src="../src/assets/images/Rectangle 139.png"
              alt=""
              className="absolute top-0 left-0 w-full rounded-md"
            />
            <div></div>
            <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
              <h2 className="text-base font-semibold w-[227px]">
                [CV] Front-End Developer - Đỗ Phú Quý
              </h2>
              <p className="text-xs font-normal">
                Cập nhật lần cuối 30-12-2023 16:11 PM
              </p>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <img
                      src="../src/assets/images/eye.svg"
                      alt="Eye Icon"
                      className="w-4 h-4"
                    />
                    <span className="text-xs">Xem CV</span>
                  </button>

                  <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.95586 5.575L7.13231 5.75144L6.95586 5.575Z"
                        fill="white"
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
                  </button>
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
        </div>
      </div>
      <div className="mt-[630px]">
        <Footer />
      </div>
    </div>
  );
}
