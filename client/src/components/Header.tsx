import React from "react";

export default function Header() {
    return <>
        {/* <div>Header</div> */}
        <div className="flex w-full justify-between pt-[20px] pb-[20px] pr-[32px] pl-[32px]">
            <div className="flex gap-[48px]">
                <img className="w-[138px] h-[32-px]" src="../src/assets/images/Logo.png" alt="" />
                <div className="flex gap-[24px]">
                    <p className="text-[16px]  font-semibold ">Việc làm</p>
                    <p className="text-[16px]  font-semibold ">Hồ sơ & CV</p>
                    <p className="text-[16px]  font-semibold ">Về chúng tôi</p>
                    <p className="text-[16px]  font-semibold ">Liên hệ</p>
                </div>
            </div>
            <div className="flex w-[88px] h-[20px] gap-[10px] mr-[80px] justify-center items-center text-center">
                <img className="w-[20px] h-[20px]" src="../src/assets/images/VN.png" alt="" />
                <select name="" id="">
                    <option value="VN">VN</option>
                    <option value="UK">UK</option>
                    <option value="US">US</option>
                    <option value="TQ">TQ</option>
                </select>
                <p className="text-gray-300">|</p>
                <div className="flex justify-center items-center text-center">
                    <button className="w-[80px] h-[40px]">Đăng ký</button>
                    <button className="bg-red-500 text-white w-[100px] h-[40px] rounded-[8px]">Đăng nhập</button>
                </div>
            </div>
        </div>

    </>;

}