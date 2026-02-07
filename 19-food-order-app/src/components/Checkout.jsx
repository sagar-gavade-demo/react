import Modal from "./UI/Modal";
import { useContext } from "react";
import { CartContext } from "../store/CartContext";
import { currencyFormatter } from "../utils/formatting";
import Input from "./UI/Input";
import Button from "./UI/Button";
import { UserProgressContext } from "../store/UserProgressContext";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const reqConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
}

export default function Checkout() {

    const cartCtx = useContext(CartContext);
    const {
        progress,
        showCart,
        hideCart,
        showCheckout,
        hideCheckout
    } = useContext(UserProgressContext);

    const {
        data,
        loading: isSending,
        error,
        sendRequest
    } = useHttp("http://localhost:3000/orders", reqConfig, []);

    const totalCartPrice = cartCtx.items.reduce((totalPrice, item) => (totalPrice + (item.price * item.quantity)), 0);

    function handleCheckoutOrder(event) {
        event.preventDefault();

        const fd = new FormData(event.target);
        const customerData = Object.fromEntries(fd.entries());

        sendRequest(JSON.stringify({
            order: {
                items: cartCtx.items,
                customer: customerData
            }
        }));

        hideCheckout();
    }

    const actions = (<>
        <Button className="button" textOnly onClick={hideCheckout}>Close</Button>
        <Button>Submit Order</Button>
    </>);

    return (
        <Modal className="checkout"
            open={progress === 'checkout'}
            onClose={progress === 'checkout' ? hideCheckout : null}
        >
            <form onSubmit={handleCheckoutOrder}>
                <h1>Checkout</h1>
                <p>Total price : {currencyFormatter.format(totalCartPrice)}</p>
                <Input id="name" type="text" label="Full Name" />
                <Input id="email" type="email" label="E-Mail Address" />
                <Input id="street" type="text" label="Street" />
                <div className="control-row">
                    <Input id="postal-code" type="text" label="Postal Code" />
                    <Input id="city" type="text" label="City" />
                </div>
                {error && <Error title="Failed to submit order" message={error}/>}
                <div className="modal-actions">
                    {isSending ? <p>Sending Data</p> : actions}
                </div>
            </form>
        </Modal>
    )
}
