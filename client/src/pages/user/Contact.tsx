import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Contact() {
  return (
    <>
      <div>
        <Header />
        {/* Banner Section */}
        <div className="relative">
          <img
            src="../src/assets/images/Banner2.png"
            className="w-full h-full "
            alt="Banner"
          />
        </div>
        <div className="text-center py-[94px]">
          <h2 className="uppercase font-bold text-[32px]">
            kết nối với chúng tôi
          </h2>
          <p className="text-md text-[24px]">
            kết nối với Rikkei Jobs để gia tăng việc làm{" "}
          </p>
        </div>
          <img
            src="../src/assets/images/Decor.png"
            className="absolute left-0 top-48 mt-[295px] w-[750px] h-[543px] "
            alt="Decor"
          />
        <div className="relative mt-[-100px] flex justify-center items-center">
          {/* Decor and Images Section */}

          {/* Image Container */}
          <div className="flex gap-4 mt-[100px]">
            <img
              src="../src/assets/images/Frame 3713.png"
              className="w-[588px] h-[744px] rounded-[20px]"
              alt="Frame 3713"
            />
            <img
              src="../src/assets/images/DTA.png"
              className="w-[588px] h-[800px] rounded-[20px]"
              alt="DTA"
            />
          </div>
        </div>
      </div> <br /> <br /> <br />
      <Footer></Footer>
    </>
  );
}
