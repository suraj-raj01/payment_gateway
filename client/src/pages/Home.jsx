import React, { useEffect, useState } from "react";
import { ShoppingBag, ShoppingCart } from 'lucide-react';
import { addCartData } from "../redux/cartSlice";
import {useDispatch} from "react-redux"
const Home = () => {
  const products = [
    {
      id:1,
      productname: "lenovo",
      price: 50000,
      productimage: "https://cdn.thewirecutter.com/wp-content/media/2024/11/cheapgaminglaptops-2048px-7981.jpg"
    },
    {
      id:2,
      productname: "asus",
      price: 40000,
      productimage: "https://www.stuff.tv/wp-content/uploads/sites/2/2023/05/Asus-Zenbook-Pro-14-OLED-verdict.jpg?w=1024"
    },
    {
      id:3,
      productname: "dell",
      price: 80000,
      productimage: "https://www.zdnet.com/a/img/resize/8498a627daa1b4826617ff4f730dc624b80c09ec/2023/03/15/aab7e0d4-e274-4e0e-8252-d6469c633d90/holding-up-the-hp-dragonfly-pro-chromebook.jpg?auto=webp&fit=crop&height=900&width=1200"
    },
    {
      id:4,
      productname: "Acer",
      price: 70000,
      productimage: "https://static.independent.co.uk/2025/08/27/16/02/Best-laptops-Indybest-review.png"
    }
  ];

  const dispatch = useDispatch();
  const addDataToCart = (id, productname,price,productimage,) => {
    dispatch(
      addCartData({
        id, 
        productname,
        price,
        productimage,
        qnty: 1,
      })
    )
  }
  return (
    <div className='grid grid-cols-1 p-2 md:grid-cols-4 gap-4'>
      {import.meta.env.VITE_API_KEY}
      {products.map((item, index) => {
        return (
          <>
            <div key={index} className='border border-gray-400 rounded-md fgrid grid-cols-1 p-3'>
              <img src={item.productimage || ''} alt="product i
              id:1,mage" className='rounded-md h-60 w-full' />
              <h2 className='font-semibold pt-2'>Model : {item.productname}</h2>
              <p className='font-semibold '>Price : {item.price}</p>
              <div className='flex items-center justify-start gap-3'>
                <button className='p-2 text-sm bg-green-600 border-neutral-50 text-white shadow-md font-bold border rounded-md mt-10 flex gap-2 cursor-pointer'
                onClick={() => {
                    addDataToCart(
                      item.id,
                      item.productname,
                      item.price,
                      item.productimage,
                    )
                }}
                >
                  <ShoppingCart className='h-5' 
                  /> Add To Cart
                </button>
                {/* <button onClick={checkOut} className='p-2 text-sm bg-green-600 border-neutral-50 text-white shadow-md font-bold border rounded-md mt-10 flex gap-2 cursor-pointer'>
                  <ShoppingBag className='h-5' /> CheckOut
                </button> */}
              </div>
            </div>
          </>
        )
      })}
    </div>
  )
}

export default Home