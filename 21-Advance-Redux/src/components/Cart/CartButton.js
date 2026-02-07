import classes from './CartButton.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { uiActions } from '../../store/uiStore';

const CartButton = (props) => {

  const dispatch = useDispatch();

  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  function handleCartButton(){
    dispatch(uiActions.toggle());
  }

  return (
    <button className={classes.button} onClick={handleCartButton}>
      <span>My Cart</span>
      <span className={classes.badge}>{totalQuantity}</span>
    </button>
  );
};

export default CartButton;
