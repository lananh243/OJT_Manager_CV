import React, { useEffect, useState } from 'react'
import MenuAdmin from '../../components/MenuAdmin'
import HeaderAdmin from '../../components/HeaderAdmin'
import axios from 'axios'
import type { User } from  '../../interface/user/user' 



export default function User() {

    const [users, setUsers] = useState<User[]>([])

    useEffect(() => {
      
        axios.get(' http://localhost:8080/users')
            .then(response => setUsers(response.data))
            .catch(error => console.error("Error fetching users:", error))
    }, [])

    return (
        <div className='flex'>

            <div>
                <MenuAdmin></MenuAdmin>
            </div>

            <div className='w-screen'>
                <HeaderAdmin></HeaderAdmin>
                <br />
                <div className='p-[20px]'>


                    <div className='flex justify-between'>
                        <h1 className='font-extrabold'>Quản lí người dùng</h1>
                        <button className='bg-red-600 text-white font-semibold p-[7px] rounded'>Thêm người dùng</button>
                    </div>
                    <br />
                    <hr />
                    <br />
                    <table border={1} className='border border-1 w-full justify-center items-center text-center'>
                        <thead className='border border-1 bg-red-100 text-red-500'>
                            <tr>
                                <td>id</td>
                                <td>Email</td>
                                <td>Gender</td>
                                <td>Phone</td>
                                <td>Address</td>
                                <td>CreateAt</td>
                                <td>Action</td>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user:User) => (
                                <tr key={user.id} className='hover:bg-gray-100'>
                                    <td className='border px-4 py-2'>{user.id || 'không xác định'}</td>
                                    <td className='border px-4 py-2'>{user.email || 'không xác định'}</td>
                                    <td className='border px-4 py-2'>{user.gender || 'không xác định'}</td>
                                    <td className='border px-4 py-2'>{user.phone || 'không xác định' }</td>
                                    <td className='border px-4 py-2'>{user.address || 'không xác định' }</td>
                                    <td className='border px-4 py-2'>{user.createAt || 'không xác định' }</td>
                                    <td></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>
            </div>





        </div>

    )
}
