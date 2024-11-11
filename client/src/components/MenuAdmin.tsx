import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function MenuAdmin() {
    const navigate = useNavigate();
    const handleUser = ()=>{
        navigate('/admin/user')
    }
    return (
        <div>
            <div className='w-[250px] h-screen bg-red-600 p-[17px] '>
            <img className='w-[290px] h-[60px] bg-white p-[10px]' src="../src/assets/images/Logo.png" alt="" />

                {/* <div  className='bg-white flex gap-[20px] rounded justify-center text-center'>
                    <img className='w-[40px] h-[40px]' src="../src/assets/images/award.png" alt="" />
                    <h1 className='font-serif text-[30px] '>ADMIN</h1>
                </div> */}
                <br />
                <hr />
                <br />
                <ul className='flex flex-col gap-[30px] p-[10px]'> 
                    <li onClick={handleUser} className='p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px]'>Người dùng</li>
                    <li className='p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px]'>CV</li>
                    <li className='p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px]'>Doanh nghiệp</li>
                    <li className='p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px]'>Công việc</li>
                    <li className='p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white   hover:text-black w-[250px]'>Chứng chỉ</li>
                </ul>

            </div>
        </div>
    )
}
