import React from 'react'
import { ShoppingCart } from 'lucide-react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const ProductData = useSelector(state => state.addtoCart.cart);

    const navigate = useNavigate();
    const cartItem=()=>{
        navigate("/cartitems")
    }
    const home=()=>{
        navigate("/")
    }
    return (
        <section className='flex items-center justify-between w-full mb-2 shadow-md'>
            <div className='font-bold pl-4 cursor-pointer' onClick={home}>
                Ecommerce
            </div>
            <div className='h-auto p-4 w-full flex items-center justify-end pr-4 cursor-pointer' onClick={cartItem}>
                <ShoppingCart /><sup className='border rounded-full h-5 w-5 flex items-center justify-center font-black p-2'>{ProductData.length}</sup>
            </div>
        </section>
    )
}

export default Navbar