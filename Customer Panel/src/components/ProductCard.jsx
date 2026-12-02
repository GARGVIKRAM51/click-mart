import axios from 'axios'
import { Plus, Minus, ShoppingCart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVER_URL } from '../../config/config'

const ProductCard = () => {
    const token = localStorage.getItem("token")
    const [formData, setFormData] = useState([])
    const [quantities, setQuantities] = useState({})
    // console.log(formData);

    const fetchProduct = async () => {
        try {
            const res = await axios.get(`${SERVER_URL}/admin/get-all-products`, {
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
    useEffect(() => {
        fetchProduct()
    }, [token])

    return (
        <>
            <div className='flex flex-wrap gap-3'>
                {
                    formData.map((item) => {
                        return (
                            <>
                                <div >
                                    <div className="w-70 h-100 bg-white rounded-2xl overflow-hidden border mt-6">
                                        <img
                                            src={item.image_url}
                                            className="w-full h-50 object-cover"
                                        />
                                        <div className="p-4 justify-items-center text-8xl">
                                            <h2 className="text-xl font-semibold">{item.PName}</h2> 

                                            <p className="text-gray-500 text-sm mt-1">
                                                {item.PDesc}
                                            </p>
                                            <p className="text-gray-500 text-sm mt-1">
                                            <span className='font-medium'>MRP : </span>    {item.MRP}
                                            </p>
                                            <p className="text-gray-500 text-sm mt-1">
                                            <span className='font-medium'> Price : </span>    {item.price}
                                            </p>
                                            
                                        </div>
                                        <div className="flex justify-end gap-3 p-2">
                                            <div>
                                                <Plus size={18} className='bg-blue-100 text-blue-600 rounded-lg p-1 hover:bg-blue-200 inline' onClick={() => setQuantities({...quantities, [item._id]: (quantities[item._id] || 0) + 1})} />
                                                <span className='px-2 inline'>{quantities[item._id] || 0}</span>
                                                <Minus size={18} className='bg-blue-100 text-blue-600 rounded-lg p-1 hover:bg-blue-200 inline' onClick={() => setQuantities({...quantities, [item._id]: Math.max(0, (quantities[item._id] || 0) - 1)})}  />
                                            </div>
                                            <Link to={`/edit-product/${item._id}`}>
                                                <button
                                                    className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                                                >
                                                    <ShoppingCart size={18} />
                                                </button>
                                            </Link>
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

export default ProductCard