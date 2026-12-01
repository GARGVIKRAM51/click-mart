import axios from "axios"
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-hot-toast"
import { SERVER_URL } from '../../config/config'

const EditCategory = () => {
    const { id: categoryId } = useParams()
    const token = localStorage.getItem("token")
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        CName: "",
        CDesc: "",
        imageUrl: ""
    })
    const [preview, setPreview] = useState("")
    const [imageFile, setImageFile] = useState(null)

    const fetchCategory = async () => {
        try {
            const res = await axios.get(`${SERVER_URL}/admin/get-category-details/${categoryId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const category = res.data.data
            setFormData({
                CName: category.CName || "",
                CDesc: category.CDesc || "",
                imageUrl: category.image_url || ""
            })
            setPreview(category.image_url || "")
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to load category")
        }
    }
    useEffect(() => {
        fetchCategory()
    }, [categoryId, token])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleImageChange = (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        setImageFile(file)
        setPreview(URL.createObjectURL(file))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const data = new FormData()
            data.append("CName", formData.CName)
            data.append("CDesc", formData.CDesc)
            if (imageFile) {
                data.append("category_image", imageFile)
            }
            const res = await axios.post(`${SERVER_URL}/admin/edit-category/${categoryId}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success(res.data.message)
            navigate("/categories")

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update category")
        }
    }
    return (
        <>
            <div className="flex w-full bg-white rounded-2xl shadow-md overflow-hidden border border-orange-100">
                <div className="w-1/2 bg-orange-50 flex items-center justify-center">
                    {preview ? (
                        <img
                            src={preview}
                            alt="Category preview"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <p className="text-sm text-gray-500">No category image available</p>
                    )}
                </div>

                <div className="w-1/2 p-8">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Edit Category
                    </h2>

                    <form className="space-y-3" onSubmit={handleSubmit} >
                        <input
                            name="CName"
                            onChange={handleChange}
                            value={formData.CName}
                            placeholder="Category Name"
                            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />

                        <textarea
                            name="CDesc"
                            onChange={handleChange}
                            value={formData.CDesc}
                            placeholder="Category Description"
                            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />

                        <input
                            type="file"
                            onChange={handleImageChange}
                            accept="image/*"
                            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />

                        <button
                            type="submit"
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-xl transition-all duration-300 disabled:opacity-50"
                        >
                            Update Category
                        </button>
                    </form>
                </div>
            </div>

        </>
    )
}

export default EditCategory