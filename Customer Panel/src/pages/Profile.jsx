import axios from 'axios'
import { useEffect, useState } from 'react'
import { SERVER_URL } from '../../config/config'

const Profile = () => {
    const token = localStorage.getItem("token")
    const [formData, setFormData] = useState([])

    const fetchProfile = async () => {
        try {
            const res = await axios.get(`${SERVER_URL}/admin/get-profile`, {
                headers: {
                    Authorization: `Bearer ${token} `
                }
            })
            console.log(res.data.data);
            setFormData(res.data.data)
        } catch (error) {
            console.log(error.response);
        }
    }
    useEffect(() => {
        fetchProfile()
    }, [token])

    return (
        <>
            <div>
                <label className="block text-gray-700 font-bold mb-2" htmlFor="full_name">
                    Full Name
                </label>
                <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    value={formData.full_name}
                    readOnly
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
                />
            </div>
            <div>
                <label className="block text-gray-700 font-bold mb-2" htmlFor="email">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    readOnly
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
                />
            </div>
            <div>
                <label className="block text-gray-700 font-bold mb-2" htmlFor="phone_no">
                    Phone Number
                </label>
                <input
                    type="text"
                    id="phone_no"
                    name="phone_no"
                    value={formData.phone_no}
                    readOnly
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
                />
            </div>
            <div>
                {formData.profile_pic && (
                    <img
                        src={formData.profile_pic}
                        alt="Profile"
                        className="w-32 h-32 object-cover rounded-full"
                    />
                )}
            </div>
        </>
    )
}

export default Profile