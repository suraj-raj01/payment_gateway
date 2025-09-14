import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { itemDel, itemInc, itemDec } from "../redux/cartSlice"; // adjust path
import { Minus, Plus, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CartItems = () => {
    const dispatch = useDispatch();
    const ProductData = useSelector((state) => state.addtoCart.cart);

    const navigate = useNavigate();

    if (!ProductData || ProductData.length === 0) {
        return <p className="text-center text-gray-500 mt-10">🛒 Your cart is empty.</p>;
    }

    let totalPrice = 0;
    ProductData.map((key)=>{
        totalPrice+= Number(key.price*key.qnty);
    })

    return (
        <div className="overflow-x-auto mt-6">
            <table className="min-w-full border border-gray-200 shadow-md rounded-lg overflow-hidden">
                <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
                    <tr>
                        <th className="py-3 px-4 text-left">Name</th>
                        <th className="py-3 px-4 text-left">Price</th>
                        <th className="py-3 px-4 text-left">Image</th>
                        <th className="py-3 px-4 text-left">Update</th>
                        <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm">
                    {ProductData.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition">
                            <td className="py-3 px-4 font-medium">{item.productname}</td>
                            <td className="py-3 px-4 text-green-600 font-semibold">₹{item.price*item.qnty}</td>
                            <td className="py-3 px-4">
                                <img
                                    src={item.productimage || "https://via.placeholder.com/100"}
                                    alt={item.productname}
                                    className="w-20 h-20 object-cover rounded-md border"
                                />
                            </td>

                            <td className="py-3 px-4 text-green-600 font-semibold">
                                <div className="flex items-center justify-start gap-3">
                                    <Minus className="h-5 rounded-full shadow" onClick={() => { dispatch(itemDec({ id: item.id })) }} />
                                    <b>{item.qnty}</b>
                                    <Plus className="h-5 rounded-full shadow" onClick={() => { dispatch(itemInc({ id: item.id })) }} />
                                </div>
                            </td>
                            <td className="py-3 px-4 text-center flex gap-2 items-center justify-center">
                                <button
                                    onClick={() => dispatch(itemDel({id:item.id}))}
                                    className="bg-red-500 flex gap-2 items-center justify-center text-white px-3 py-2 rounded-md shadow hover:bg-red-600 transition"
                                >
                                    <Trash className="h-5" /> Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="p-5 text-center">
                <h3 className="font-bold">Total Price : {totalPrice}{".00 ₹"}</h3>
                <button className="bg-green-700 mt-5 p-3 rounded-md text-white font-bold" onClick={() => { navigate("/checkout") }}>
                    CHECKOUT BILL
                </button>
            </div>
        </div>
    );
};

export default CartItems;
