import logoImg from "../assets/logo.jpg";
import Button from "./UI/Button";
import { useContext } from "react";
import { CartContext } from "../store/CartContext";
import { UserProgressContext } from "../store/UserProgressContext";

export default function Header() {
    const cartCtx = useContext(CartContext);
    const {
        showCart,
        hideCart,
        shoWCheckout,
        hideCheckout
    } = useContext(UserProgressContext);

    function handleCartModal() {
        showCart();
    }

    const cartQuantity = cartCtx.items.reduce((totalCart, item) => {
        return totalCart + item.quantity;
    }, 0);

    return (
        <header id="main-header">
            <div id="title">
                <img src={logoImg} alt="A restaurant" />
                <h1>Reactfood</h1>
            </div>
            <nav>
                <Button textOnly onClick={handleCartModal}>Cart ({cartQuantity})</Button>
            </nav>
        </header>
    )
}
