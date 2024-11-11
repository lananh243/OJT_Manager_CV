
import React, { useState } from 'react';
import { User } from '../../interface/user/user';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [errorField, setErrorField] = useState({ email: '', password: '' });

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleLogin = async () => {
        setError('');
        setErrorField({ email: '', password: '' });

        // Kiểm tra các trường trống
        if (!email) {
            setErrorField(prev => ({ ...prev, email: 'Email không được để trống' }));
            return;
        }
        if (!validateEmail(email)) {
            setErrorField(prev => ({ ...prev, email: 'Email không đúng định dạng' }));
            return;
        }
        if (!password) {
            setErrorField(prev => ({ ...prev, password: 'Mật khẩu không được để trống' }));
            return;
        }

        try {
            const response = await fetch('http://localhost:8080/users');
            const data: User[] = await response.json();

            // Tìm người dùng có email và mật khẩu khớp
            const user = data.find(
                (user: User) => user.email === email && user.password === password
            );

            if (user) {
                // Kiểm tra status của người dùng
                if (user.status !== 'active') {
                    setError('Tài khoản của bạn không hoạt động');
                    return;
                }

                // alert('Đăng nhập thành công');
                setError('');
            } else {
                // Không tìm thấy người dùng
                setError('Tài khoản không tồn tại');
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
                        <img className="relative bottom-24 w-[138px] h-[32px]" src="../src/assets/images/Logo.png" alt="" />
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
                        {errorField.email && <p className="text-red-500">{errorField.email}</p>}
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
                        {errorField.password && <p className="text-red-500">{errorField.password}</p>}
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
