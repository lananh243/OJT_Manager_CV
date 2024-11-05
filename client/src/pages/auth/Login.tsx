
import React, { useState } from 'react';
import { User } from '../../interface/index';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        try {
            const response = await fetch('http://localhost:3000/user');
            const data: User[] = await response.json(); // Xác định kiểu là User[]
    
            // Tìm người dùng có email và password khớp
            const user = data.find(
                (user: User) => user.email === email && user.password === password
            );
    
            if (user) {
                // Đăng nhập thành công
                alert('Đăng nhập thành công');
                setError('');
                // Có thể lưu thông tin vào localStorage hoặc context tại đây
            } else {
                // Sai thông tin đăng nhập
                setError('Email hoặc mật khẩu không đúng');
            }
        } catch (error) {
            console.error('Lỗi khi gọi API:', error);
            setError('Có lỗi xảy ra, vui lòng thử lại sau');
        }
    };
    

    return (
        <div className="flex gap-[135px] w-[1408px]">
            <div>
                <img src="../src/assets/images/Decor.png" alt="" />

                <div className="border-none w-[481px] h-[468px] flex-col flex gap-6 ml-[120px]">
                    <div>
                        <img className="relative  bottom-24 w-[138px] h-[32px]" src="../src/assets/images/Logo.png" alt="" />
                        <h1 className="font-bold text-[32px]">Đăng Nhập</h1>
                        <p>Cùng phát triển con đường sự nghiệp với Rikkei Jobs</p>
                    </div>
                    <div className="flex flex-col">
                        <p>Email</p>
                        <input
                            className="border border-gray-400 rounded-[8px] h-[35px]"
                            type="email"
                            placeholder="you@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col">
                        <p>Mật khẩu</p>
                        <input
                            className="border border-gray-400 rounded-[8px] h-[35px] p-2"
                            type="password"
                            placeholder="***********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="flex justify-between gap">
                        <div>
                            <input type="checkbox" /> Ghi nhớ mật khẩu
                        </div>
                        <b className="text-red-500">Quên mật khẩu?</b>
                    </div>
                    {error && <p className="text-red-500">{error}</p>}
                    <button
                        className="text-white bg-red-500 w-[481px] h-[35px] rounded-[8px]"
                        onClick={handleLogin}
                    >
                        Đăng nhập
                    </button>
                </div>
                <div>
                    <p className='ml-[249px]'>
                        Bạn chưa có tài khoản? <b className='font-bold text-red-500'>Đăng kí</b>
                    </p>
                </div>
            </div>
            <div>
                <img className="w-[704px] h-[960px]" src="../src/assets/images/IMG@2x.png" alt="" />
            </div>
        </div>
    );
}
