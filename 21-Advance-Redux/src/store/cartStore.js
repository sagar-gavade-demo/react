import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
        totalQuantity: 0,
    },

    reducers: {
        addItemToCart(state, action) {
            const newItem = action.payload;
            // console.log(newItem);
            const existingItem = state.items.find(item => item.id === newItem.id);

            state.totalQuantity++;
            if (!existingItem) {

                state.items.push({
                    id: newItem.id,
                    quantity: 1,
                    price: newItem.price,
                    // totalPrice: newItem.price,
                });

            } else {

                existingItem.quantity++;
                // totalPrice = totalPrice + newItem.price;
            }

        },

        removeItemFromCart(state, action) {
            const rmItemId = action.payload;

            const existingItem = state.items.find(item => item.id === rmItemId);

            state.totalQuantity--;
            if(existingItem.quantity === 1){
                state.items.filter(item => item.id !== rmItemId);
            }else{
                existingItem.quantity--;
            }
        }
    }
});

export const cartActions = cartSlice.actions;
export default cartSlice;