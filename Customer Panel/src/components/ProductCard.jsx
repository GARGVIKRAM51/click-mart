import axios from 'axios'
import { Plus, Minus, ShoppingCart, TrashIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVER_URL } from '../../config/config'
import { useGlobalContext } from '../context/GlobalContext'

const ProductCard = () => {
    const token = localStorage.getItem("token")
    const [formData, setFormData] = useState([])
    const { cartItems, setCartItems } = useGlobalContext();

    const fetchProduct = async () => {
        try {
            const res = await axios.post(`${SERVER_URL}/customer/products-list`, {}, {
                headers: {
                    Authorization: `Bearer ${token} `
                }
            })
            console.log(res);
            setFormData(res.data.data)
        } catch (error) {
            console.log(error.response);
        }
    }
    useEffect(() => {
        fetchProduct()
    }, [token])
    
    const fetchCart = async () => {
        try {
            const res = await axios.get(`${SERVER_URL}/customer/get-cart`, {
                headers: {
                    Authorization: `Bearer ${token} `
                }
            })
            console.log(res);
            const cartData = res.data.data;
            const cartItemsMap = {};
            cartData.forEach(item => {
                cartItemsMap[item.product_id] = item.quantity;
            });
            setCartItems(cartItemsMap);
        } catch (error) {
            console.log(error.response);
        }
    }
    useEffect(() => {
        fetchCart()
    }, [token])

    const upseartCart = async (id, quantity) => {
        console.log(id, quantity)
        if (quantity < 0) {
            return;
        }   
        try {
            const data = {"product_id": id, "quantity": quantity}

            const res = await axios.post(`${SERVER_URL}/customer/upsert-to-cart`,data, {
                headers: {
                    Authorization : `Bearer ${token}`
                }
            })
            if (quantity === 0) {
                const updatedQuantities = { ...cartItems };
                delete updatedQuantities[id];
                setCartItems(updatedQuantities);
            } else {
                setCartItems({ ...cartItems, [id]: quantity });
            }
            console.log(res)
        } catch (error) {
            console.log(error.response)
        }
    }

    return (
        <>
            <div className='flex flex-wrap gap-3'>
                {
                    formData.map((item) => {
                        return (
                                <div key={item._id}>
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
                                        <div className="flex justify-end gap-3 p-2" style={{ display: cartItems[item._id] > 0 ? 'none' : 'block' }}>
                                            <button className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600' onClick={() => {
                                                upseartCart(item._id, 1)
                                            }}>Add to Cart</button>
                                            
                                        </div>
                                        <div className="flex justify-end gap-3 p-2" style={{ display: cartItems[item._id] > 0 ? 'flex' : 'none' }}>
                                            <TrashIcon size={38} className='bg-red-100 text-red-600 rounded-lg p-1 hover:bg-red-200 inline' onClick={() => {
                                                upseartCart(item._id, 0)
                                            }}/>
                                        </div>
                                        
                                        {/* <div className="flex justify-end gap-3 p-2">
                                            <span className='font-medium'>Quantity : </span>
                                            <div>
                                                <Plus size={18} className='bg-blue-100 text-blue-600 rounded-lg p-1 hover:bg-blue-200 inline' onClick={() => {
                                                    upseartCart(item._id, (cartItems[item._id] || 0) + 1)
                                                }}/>
                                                <span className='px-2 inline'>{cartItems[item._id] || 0}</span>
                                                <Minus size={18} className='bg-blue-100 text-blue-600 rounded-lg p-1 hover:bg-blue-200 inline' onClick={() => {
                                                    upseartCart(item._id, (cartItems[item._id] || 0) - 1)
                                                }}/>
                                            </div>
                                        </div> */}
                                    </div>
                                </div>
                        )
                    })
                }

            </div>

        </>
    )
}

export default ProductCard