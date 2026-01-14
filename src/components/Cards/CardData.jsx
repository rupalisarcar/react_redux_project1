import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Cardsdata from '../../assets/CardsData';
import './Card.css';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/features/cartSlice';
import toast from 'react-hot-toast';

const CardData = () => {
  const [cardsData, setCardsData]=useState(Cardsdata);
  const dispatch = useDispatch()
  const send=(item)=>{
    dispatch(addToCart(item))
    toast.success('Item added in your cart')
  }
  return (
    <>
      <section className='item_section mt-4 container'>
        <h2 className='px-4' style={{fontWeight:600}}>Restaurants in India Open Now</h2>
      </section>
      <div className='row mt-2 d-flex justify-content-around align-items-center'>
        {cardsData && cardsData.map((item)=>(
          <Card style={{ width: '22rem', border:'none' }} className='hove mb-4' key={item.id}>
            <Card.Img variant="top" className='cd' src={item.imgdata} />
            <div className='card_body'>
              <div className='upper_data d-flex mt-3 justify-content-between'>
                <h4 className='mt-2'>{item?.dish}</h4>
                <span>{item?.rating}&nbsp;★</span>
              </div>
            </div>
            <div className="lower_data d-flex justify-content-between ">
              <h5>{item.address}</h5>
              <span>₹ {item.price}</span>
            </div>
            
            <div className="extra"></div>

            <div className="last_data d-flex justify-content-between align-items-center">
              <img src={item.arrimg} className='limg' alt="" />
              <Button style={{ width: "150px", background: "#ff3054db", border: "none" }} variant='outline-light' className='mt-2 mb-2' onClick={()=>send(item)}>Add TO Cart</Button>
              <img src={item.delimg} className='laimg' alt="" />
            </div>

          </Card>
        ))}
      </div> 
    </>
  )
}

export default CardData