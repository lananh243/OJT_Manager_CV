import Footer from "../../components/Footer";
import Header from "../../components/Header";

export default function Candidate() {
  return (
    <div>
      <Header />
      <div className="bg-[#fbf7f7] min-h-screen flex flex-col">
        <div className="w-full">
          <img
            src="../src/assets/images/2 - Banner.png"
            className="h-[330px] w-full"
            alt=""
          />
        </div>
        <div className="w-[1270px] m-auto">
          <div className=" mt-[100px]">
            <div className="flex justify-between items-center">
              <div className="flex gap-[24px]">
                <div className="relative w-[338px]">
                  <img
                    src="../src/assets/images/briefcase.svg"
                    alt="briefcase icon"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                  />
                  <select
                    name=""
                    id=""
                    className="w-full h-[44px] border-[#DDDDDD] border-2 pl-10 rounded-md bg-[#FFFFFF]"
                  >
                    <option value="">Vị trí</option>
                  </select>
                </div>

                <div className="relative w-[338px]">
                  <img
                    src="../src/assets/images/personalcard.svg"
                    alt="briefcase icon"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                  />
                  <select
                    name=""
                    id=""
                    className="w-full h-[44px] border-[#DDDDDD] border-2 pl-10 rounded-md bg-[#FFFFFF]"
                  >
                    <option value="">Tên ứng viên</option>
                  </select>
                </div>
                <div className="relative w-[338px]">
                  <img
                    src="../src/assets/images/award.svg"
                    alt="briefcase icon"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                  />
                  <select
                    name=""
                    id=""
                    className="w-full h-[44px] border-[#DDDDDD] border-2 pl-10 rounded-md bg-[#FFFFFF]"
                  >
                    <option value="">Kinh nghiệm làm việc</option>
                  </select>
                </div>
              </div>
              <div>
                <button className="w-[140px] h-[48px] bg-[#AB1F24] text-md rounded-md font-semibold text-white">
                  Tìm kiếm
                </button>
              </div>
            </div>
          </div>
          <div className="mt-[48px] flex justify-between">
            <h1 className="text-2xl font-bold text-[#000000]">
              Tất cả ứng viên
            </h1>
            <div>
              <span className="text-xs font-normal text-[#595959]">
                Sắp xếp theo :{" "}
              </span>
              <select
                name=""
                id=""
                className="w-[100px] h-[20px] text-[#BC2228] text-sm font-semibold"
              >
                <option value="">Từ A - Z</option>
              </select>
            </div>
          </div>
          <hr className="mt-[24px]" />
          <div className="mt-[24px] flex gap-[24px]">
            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-2-TQ0A2wuI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-32 h-[28px] bg-[#ECFCF3] text-sm text-[#027A48] rounded-3xl">
                  Project Manager
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Đỗ Hữu Duy</p>
                <p className="text-[#676767] text-base font-normal">26 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-3-B5CFKX2m.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[28px] bg-[#F0F9FF] text-sm text-[#026AA2] rounded-3xl">
                  Full-stack Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Việt An
                </p>
                <p className="text-[#676767] text-base font-normal">35 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Senior</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-1-C3ohOFJI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-16 h-[26px] bg-[#FFF6ED] text-sm text-[#C4320A] rounded-3xl">
                  Tester
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Hồ Huy Anh</p>
                <p className="text-[#676767] text-base font-normal">30 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/avata.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[26px] bg-[#FEF3F2] text-sm text-[#B42318] rounded-3xl">
                  Font-end Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Hồng Thái
                </p>
                <p className="text-[#676767] text-base font-normal">24 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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
          <div className="mt-6 flex gap-[24px]">
            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-3-B5CFKX2m.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[28px] bg-[#F0F9FF] text-sm text-[#026AA2] rounded-3xl">
                  Full-stack Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Việt An
                </p>
                <p className="text-[#676767] text-base font-normal">35 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Senior</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-2-TQ0A2wuI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-32 h-[28px] bg-[#ECFCF3] text-sm text-[#027A48] rounded-3xl">
                  Project Manager
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Đỗ Hữu Duy</p>
                <p className="text-[#676767] text-base font-normal">26 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/avata.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[26px] bg-[#FEF3F2] text-sm text-[#B42318] rounded-3xl">
                  Font-end Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Hồng Thái
                </p>
                <p className="text-[#676767] text-base font-normal">24 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-1-C3ohOFJI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-16 h-[26px] bg-[#FFF6ED] text-sm text-[#C4320A] rounded-3xl">
                  Tester
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Hồ Huy Anh</p>
                <p className="text-[#676767] text-base font-normal">30 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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
          <div className="mt-6 flex gap-[24px]">
            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-1-C3ohOFJI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-16 h-[26px] bg-[#FFF6ED] text-sm text-[#C4320A] rounded-3xl">
                  Tester
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Hồ Huy Anh</p>
                <p className="text-[#676767] text-base font-normal">30 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/avata.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[26px] bg-[#FEF3F2] text-sm text-[#B42318] rounded-3xl">
                  Font-end Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Hồng Thái
                </p>
                <p className="text-[#676767] text-base font-normal">24 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-2-TQ0A2wuI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-32 h-[28px] bg-[#ECFCF3] text-sm text-[#027A48] rounded-3xl">
                  Project Manager
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Đỗ Hữu Duy</p>
                <p className="text-[#676767] text-base font-normal">26 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-3-B5CFKX2m.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[28px] bg-[#F0F9FF] text-sm text-[#026AA2] rounded-3xl">
                  Full-stack Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Việt An
                </p>
                <p className="text-[#676767] text-base font-normal">35 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Senior</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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
          <div className="mt-6 flex gap-[24px] bg-[#fbf7f7]">
            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/avata.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[26px] bg-[#FEF3F2] text-sm text-[#B42318] rounded-3xl">
                  Font-end Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Hồng Thái
                </p>
                <p className="text-[#676767] text-base font-normal">24 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-1-C3ohOFJI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-16 h-[26px] bg-[#FFF6ED] text-sm text-[#C4320A] rounded-3xl">
                  Tester
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Hồ Huy Anh</p>
                <p className="text-[#676767] text-base font-normal">30 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-3-B5CFKX2m.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-36 h-[28px] bg-[#F0F9FF] text-sm text-[#026AA2] rounded-3xl">
                  Full-stack Developer
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">
                  Nguyễn Việt An
                </p>
                <p className="text-[#676767] text-base font-normal">35 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Senior</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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

            <div className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5">
              <div className="flex justify-between">
                <img
                  src="../src/assets/images/candidate-2-TQ0A2wuI.png"
                  alt=""
                  className="w-16 rounded-md"
                />
                <button className="w-32 h-[28px] bg-[#ECFCF3] text-sm text-[#027A48] rounded-3xl">
                  Project Manager
                </button>
              </div>
              <div className="mt-3 ">
                <p className="text-[#000000] text-lg font-bold">Đỗ Hữu Duy</p>
                <p className="text-[#676767] text-base font-normal">26 tuổi</p>
              </div>
              <hr className="mt-4" />
              <div className="mt-4">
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
                  <p className="text-[#676767] text-sm font-normal">Middle</p>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center gap-5">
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
          <div className="mt-12 float-end flex mb-20">
            <button className="w-[40px] h-[40px] bg-[#F8E9EA] text-[#AB1F24] rounded-full">
              1
            </button>
            <button className="w-[40px] h-[40px] text-[#919191]">2</button>
            <button className="w-[40px] h-[40px] text-[#919191]">3</button>
            <button className="w-[40px] h-[40px] text-[#919191]">...</button>
            <button className="w-[40px] h-[40px] text-[#919191]">8</button>
            <button className="w-[40px] h-[40px] text-[#919191]">9</button>
            <div className="flex gap-3 ml-2">
              <button className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full">
                <img src="../src/assets/images/arrow-left.svg" alt="" />
              </button>
              <button className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full">
                <img src="../src/assets/images/arrow-right.png" alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
