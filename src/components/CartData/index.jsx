import React, { useEffect, useState } from 'react'
import './CartData.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart,emptyCart,removeItem,removeQuantity } from '../../redux/features/cartSlice';

const CartData = () => {
    const {cart} = useSelector((state)=>state.allCart)
    const dispatch = useDispatch()
    const[totalPrice, setTotalPrice]=useState(0);

    const getNumber=(value)=>{
        console.log(value)
    }
    const gettotalPrice =()=>{
        let totalprice = 0;
        cart.map((item)=>{
            totalprice+=item?.price*item.qnty;
        })

        setTotalPrice(totalprice);
    }

    const getTotalCount=()=>{
        let quantity = 0;
        cart.map((item)=>quantity+=item.qnty)
        return quantity
    }

    useEffect(()=>{
        gettotalPrice()
    },[gettotalPrice])


    return (
        <div className='row justify-content-center m-0'>
            <div className='col-md-8 mt-5 mb-5 cardsdetails'>
                <div className='card'>
                    <div className='card-header bg-dark p-3'>
                        <div className='card-header-flex'>
                            <h5 className='text-white m-0'>Cart Calculation{cart.length>0?`(${cart.length})`:""}</h5>
                            { cart && cart.length>0 && <button className='btn btn-danger mt-0 btn-sm' onClick={()=>dispatch(emptyCart())}>
                            <i className='fa fa-trash-alt mr-2'></i><span>Empty cart</span>
                            </button>}
                        </div>
                    </div>
                    <div className='card-body p-0'>
                        { cart && cart.length===0 &&
                            <table className='table cart-table mb-0'>
                                <tbody>
                                    <tr>
                                        <td colSpan={6}>
                                            <div className='cart-empty'>
                                                <i className='fa fa-shopping-cart'></i>
                                                <p>Your cart is empty</p>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        }


                        { cart && cart.length>0 &&
                            <table className='table cart-table mb-0 table-responsive sm'>
                                <thead>
                                    <tr>
                                        <th>Action</th>
                                        <th>Product</th>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th className='text-right'><span id='amount' className='amount'>Total Amount</span></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cart && cart.map((item)=>(
                                        <tr key={item.id}>
                                            <td><button className='product-delete' onClick={()=>dispatch(removeItem(item.id))}><i className='fa fa-trash-alt mr-2'></i></button></td>
                                            <td><div className='product-img'><img src={item.imgdata} alt=""/></div></td>
                                            <td><div className='product-name'><p>{item.dish}</p></div></td>
                                            <td>Rs. {item.price}</td>
                                            <td>
                                                <div className='product-qty-container'>
                                                    <button onClick={item?.qnty>1?()=>dispatch(removeQuantity(item)):()=>dispatch(removeItem(item?.id))} className='product-qty-btn'><i className='fa fa-minus'></i></button>
                                                    <input className='qty-input-box' type='number' value={item.qnty} onChange={(event)=>getNumber(event.target.value)}/>
                                                    <button onClick={()=>dispatch(addToCart(item))} className='product-qty-btn'><i className='fa fa-plus'></i></button>
                                                </div>
                                            </td>
                                            <td className='text-right'>Rs. {item.price * item.qnty}</td>
                                        </tr>
                                    ))}                                    
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <th>&nbsp;</th>
                                        <th colSpan={3}>&nbsp;</th>
                                        <th>Items in Cart <span className='ml-2 mr-2'>: </span><span className='text-danger'>{getTotalCount()}</span></th>
                                        <th className='text-right'>Total Price <span className='ml-2 mr-2'>: </span><span className='text-danger'>Rs. {totalPrice}</span></th>
                                    </tr>
                                </tfoot>
                            </table>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartData