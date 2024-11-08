import Footer from "../../components/Footer";
import Header from "../../components/Header";
import MenuBusiness from "../../components/MenuBusiness";

export default function MangerCV() {
  return (
    <>
      <Header />
      <div className="flex gap[24px]">
        <MenuBusiness />
        {/* div to */}
        <div className=" bg-gray-100">
          <div className="flex pt-[32px]">
            <div className="px-[24px] ">
              <h1 className="font-bold ">CV đã tải lên</h1>
              <p className="text-gray-500 pt-2">
                Hãy xem và cập nhật CV mới nhất của bạn.
              </p>
            </div>
            <button className="ml-[460px] flex items-center gap-2 bg-red-100 w-[149px] h-12 px-4 rounded-lg">
              <img src="../src/assets/icons/export.png" alt="" />
              <p className="text-red-700">Tải CV lên</p>
            </button>
          </div>

          {/* noidung cv */}
          <div className="flex gap-[26px] px-[24px] mt-[24px] pt-[20px]">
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
          </div>
          {/* nd 2 */}
          <div className="flex gap-[26px] px-[24px] mt-[24px] pt-[32px]">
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
          </div>

          {/* phan trang */}
          <div className="flex items-center justify-center min-h-screen pb-[650px] ml-[650px] bg-gray-100">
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
                &lt;
              </div>

              {/* <!-- Next arrow button --> */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200  text-xl cursor-pointer">
                &gt;
              </div>
            </div>
          </div>

        </div>
      </div>
      <Footer/>
    </>
  );
}
