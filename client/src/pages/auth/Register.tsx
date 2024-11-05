import React from 'react'

export default function Register() {
    return <>
        <div className="flex gap-[135px] w-[1408px]">
            <div >
                <img src="../src/assets/images/Decor.png" alt="" />

                <div className="border-none w-[481px] h-[468px] flex-col flex gap-6  ml-[120px]">
                    <div>
                        <img className="relative absolute bottom-24 w-[138px] h-[32px]" src="../src/assets/images/Logo.png" alt="" />
                        <h1 className="font-bold  text-[32px]">Đăng ký</h1>
                        <p>Cùng phât triển con đường sự nghiệp với Rikkei Jobs</p>

                    </div>
                    <div className="flex flex-col">
                        <p>Email</p>
                        <input className="border border-gray-400 rounded-[8px] h-[35px]" type="email" placeholder="you@company.com" />
                    </div>
                    <div className="flex flex-col">
                        <p>Mật khẩu</p>
                        <input className="border border-gray-400 rounded-[8px] h-[35px] p-2" type="password" placeholder="***********" />
                    </div>
                    <div className="flex flex-col">
                        <p>Xác nhận mật khẩu</p>
                        <input className="border border-gray-400 rounded-[8px] h-[35px] p-2" type="password" placeholder="***********" />
                    </div>
                   
                    <button className="text-white bg-red-500 w-[481px] h-[35px] rounded-[8px]">Đăng ký</button>
                </div>
            </div>
            <div>
                <img className="w-[704px] h-[960px]" src="../src/assets/images/IMG.png" alt="" />
            </div>
            <div className="flex flex-col">
              <p>Email</p>
              <input
                className="border border-gray-400 rounded-[8px] h-[35px]"
                type="email"
                placeholder="you@company.com"
              />
            </div>
            <div className="flex flex-col">
              <p>Mật khẩu</p>
              <input
                className="border border-gray-400 rounded-[8px] h-[35px]"
                type="password"
                placeholder="***********"
              />
            </div>
            <div className="flex justify-between gap">
              <div>
                <input type="checkbox" />
                Ghi nhớ mật khẩu
              </div>
              <b className="text-red-500">Quên mật khẩu?</b>
            </div>
            <button className="text-white bg-red-500 w-[481px] h-[35px] rounded-[8px]">
              Đăng nhập
            </button>
          </div>
          <p>
            Bạn đã có tài khoản chưa? <b className="text-red-500">Đăng kí </b>
          </p>
        </div>
        <div>
          <img src="../src/assets/images/IMG.png" alt="" />
        </div>
      </div>
    </>
  );
}
