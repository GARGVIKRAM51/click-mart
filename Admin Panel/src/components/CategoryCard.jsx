import axios from 'axios'
import { Pencil, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVER_URL } from '../../config/config'

const CategoryCard = () => {
    const token = localStorage.getItem("token")
    const [formData, setFormData] = useState([])
    // console.log(formData);

    const fetchCategory = async () => {
        try {
            const res = await axios.get(`${SERVER_URL}/admin/get-all-category`, {
                headers: {
                    Authorization: `Bearer ${token} `
                }
            })
            // console.log(res.data.data);
            setFormData(res.data.data)
        } catch (error) {
            console.log(error.response);
        }
    }

    const handleDelete = async (categoryId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this category?");
        if (!confirmDelete) return;

        try {
            await axios.delete(`${SERVER_URL}/admin/delete-category/${categoryId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            // Refresh the category list after deletion
            fetchCategory()
        } catch (error) {
            console.log(error.response);
        }
    }

    useEffect(() => {
        fetchCategory()
    }, [token])
    return (
        <>
            <div className='flex flex-wrap gap-3'>
                {
                    formData.map((item) => {
                        return (
                            <>
                                <div >
                                    <div className="w-70 h-80 bg-white rounded-2xl overflow-hidden border mt-6">
                                        <img
                                            src={item.image_url}
                                            className="w-full h-50 object-cover"
                                        />
                                        <div className="p-4">
                                            <h2 className="text-xl font-semibold">{item.CName}</h2>

                                            <p className="text-gray-500 text-sm mt-1">
                                                {item.CDesc}
                                            </p>
                                            <div className="flex justify-end gap-3 ">
                                                <Link to={`/edit-category/${item._id}`}>
              
           
                                                <button
                                                    className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                                                >
                                                    <Pencil size={18} />
                                                </button>
                                                 </Link>

                                                <button
                                                    onClick={() => handleDelete(item._id)}
                                                    className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )
                    })
                }

            </div>

        </>
    )
}

export default CategoryCard