import Card from '../UI/Card';
import classes from './Cart.module.css';
import CartItem from './CartItem';
import { useSelector } from 'react-redux';

const Cart = (props) => {

  const items = useSelector(state => state.cart.items);

  console.log('items', items);

  return (
    <Card className={classes.cart}>
      <h2>Your Shopping Cart</h2>
      <ul>
        {
          items.map((item) => {

            let total = item.quantity * item.price;

            return (
              <CartItem
                key={item.id}
                id={item.id}
                item={{ id: item.id, title: item.title, quantity: item.quantity, total: total, price: item.price }}
              />
            );

          })
        }
      </ul>
    </Card>
  );
};

export default Cart;
