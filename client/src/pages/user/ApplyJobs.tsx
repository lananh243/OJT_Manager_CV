export default function ApplyJobs() {
  return (
    <div className="w-[1200px] m-auto">
      <div className="flex justify-between">
        <div className="w-[1036px] flex justify-between">
          <div className="relative w-[583px]">
            <input
              type="text"
              className="w-full h-[48px] pl-10 pr-20 border rounded-md"
              placeholder="Vị trí ứng tuyển"
            />
            <img
              src="../src/assets/images/Vector.svg"
              alt="icon"
              className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
            />

            <img
              src="../src/assets/images/straightLine.svg"
              alt=""
              className="pl-7 absolute top-[30px]"
            />
          </div>

          <div className="relative w-[227px]">
            <input
              type="text"
              className="w-full h-[48px] pl-10 pr-10 border rounded-md"
              placeholder="Tất cả ngành nghề"
            />

            <img
              src="../src/assets/images/briefcase.svg"
              alt="icon"
              className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
            />

            <img
              src="../src/assets/images/arrow-down.svg"
              alt="arrow"
              className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none w-[20px] h-[20px]"
            />
          </div>
          <div className="relative w-[204px]">
            <input
              type="text"
              className="w-full h-[48px] pl-10 pr-10 border rounded"
              placeholder="Tất cả địa điểm"
            />

            <img
              src="../src/assets/images/location.svg"
              alt="icon"
              className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
            />

            <img
              src="../src/assets/images/arrow-down.svg"
              alt="arrow"
              className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none w-[20px] h-[20px]"
            />
          </div>
        </div>

        <button
          className="w-[140px] h-[48px] bg-[#AB1F24] text-lg rounded-md font-semibold text-white
"
        >
          Tìm kiếm
        </button>
      </div>
      <div className="flex justify-between mt-[48px] h-[56px] ">
        <h1 className="text-2xl font-bold">Tất cả việc làm cần làm</h1>
        <div className="flex items-center">
          Sắp xếp theo :
          <div className="flex pl-4 items-center gap-6">
            <span className=" text-[#BC2228] text-lg">Mới nhất</span>
            <img
              src="../src/assets/images/arrow-down.svg"
              className=" w-[20px] h-[20px]"
              alt=""
            />
          </div>
          <div className="flex gap-2 pl-5">
            <img src="../src/assets/images/Row.jpg" alt="" />
            <img src="../src/assets/images/List.jpg" alt="" />
          </div>
        </div>
      </div>
      <hr />

      <div className="w-full border">
        <div className="flex justify-between items-center">
          <div className="h-[160px] pt-[20px] p-4 flex">
            <div className="w-[120px] mr-6">
              <img
                src="../src/assets/images/Group1-IMG.jpg"
                alt=""
                className="w-full h-full object-cover rounded"
              />
            </div>
            <div className="flex-grow">
              <div>
                <p className="text-[#AB1F24] text-2xl font-semibold">
                  SE/BrSE (Outsystem) làm việc tại Tokyo/Nagoya
                </p>
                <button className="w-[62px] h-[26px] bg-[#EEF4FF] text-[#6941C6] rounded-2xl mt-2">
                  Junior
                </button>
                <div className="mt-2 flex gap-8">
                  <div className="flex gap-3 items-center">
                    <img
                      src="../src/assets/images/clock.jpg"
                      alt=""
                      className="w-[16px] h-[16px]"
                    />
                    <p className="text-[#3D3D3D]">Cập nhật 3 giờ trước</p>
                  </div>
                  <div className="flex gap-3 items-center">
                    <img
                      src="../src/assets/images/JP.jpg"
                      alt=""
                      className="w-[16px] h-[16px]"
                    />
                    <p className="text-[#3D3D3D]">Nhật Bản</p>
                  </div>
                  <div className="flex gap-3 items-center">
                    <img
                      src="../src/assets/images/briefcase.png"
                      alt=""
                      className="w-[16px] h-[16px]"
                    />
                    <p className="text-[#3D3D3D]">Toàn thời gian</p>
                  </div>
                </div>
                <span className="text-[#848484] font-semibold h-[18px] bg-slate-200 flex items-center">
                  Còn <b>10</b> ngày để ứng tuyển
                </span>
                {/* <div className="flex justify-between items-center">
              <div>
                <button className="bg-[#AB1F24] font-semibold w-[120px] h-[40px] text-[#ffffff]">
                  Ứng tuyển
                </button>
              </div>
            </div> */}
              </div>
            </div>
          </div>
          <div>uuuuuuuuu</div>
        </div>
      </div>
    </div>
  );
}
