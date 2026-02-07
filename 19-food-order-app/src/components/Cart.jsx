import Modal from "./UI/Modal";
import { useContext } from "react";
import { CartContext } from "../store/CartContext";
import { currencyFormatter } from "../utils/formatting";
import Button from "./UI/Button";
import { UserProgressContext } from "../store/UserProgressContext";
import CartItem from "./CartItem";

export default function Cart() {

    const cartCtx = useContext(CartContext);
    const {
        progress,
        showCart,
        hideCart,
        showCheckout,
        hideCheckout
    } = useContext(UserProgressContext);

    function handleCartModalClose() {
        hideCart();
    }

    function handleCartModalCheckout() {
        showCheckout();
    }

    const totalCartPrice = cartCtx.items.reduce((totalPrice, item) => totalPrice + (item.price * item.quantity), 0)

    return (
        <Modal className="cart"
            open={progress === 'cart'}
            onClose={progress === 'cart' ? hideCart : null}>
            <h2>Your Cart</h2>
            <ul>
                {cartCtx.items.map((item) => (
                    <CartItem key={item.id} name={item.name} quantity={item.quantity} price={item.price} onDecrease={() => { cartCtx.removeItem(item.id) }} onIncrease={() => { cartCtx.addItem(item) }} />
                ))}
            </ul>
            <p className="cart-total">{currencyFormatter.format(totalCartPrice)}</p>
            <p className="modal-actions">
                <Button textOnly onClick={handleCartModalClose}>Close</Button>
                {cartCtx.items.length > 0 && (<Button onClick={handleCartModalCheckout}>Checkout Cart</Button>)}
            </p>
        </Modal>
    )
}
