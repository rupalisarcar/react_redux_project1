import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    cart:[]
}

const cartSlice = createSlice({
    name:'cartslice',
    initialState,
    reducers:{
        addToCart:(state,action)=>{
            const itemIndex = state.cart.findIndex((item)=>item.id===action.payload.id)
            if(itemIndex>=0){
                state.cart[itemIndex].qnty+=1;
            }else{
                state.cart=[...state.cart,{...action.payload,qnty:1}]
            }
        },

        //decreament quantity
        removeQuantity:(state,action)=>{
            const itemIndex = state.cart.findIndex((item)=>item.id===action.payload.id)
            if(state.cart[itemIndex].qnty>=1) state.cart[itemIndex].qnty-=1;
        },

        //delete particular item
        removeItem:(state,action)=>{
            const data = state.cart.filter((el)=>el.id!==action.payload)
            state.cart=[...data]
        },
        //empty cart
        emptyCart:(state,action)=>{
            state.cart=[]
        },
    }
})

export const {addToCart,removeQuantity, removeItem, emptyCart}=cartSlice.actions;
export default cartSlice.reducer;