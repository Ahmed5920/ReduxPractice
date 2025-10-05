import classes from "./CartButton.module.css";
import { useSelector,useDispatch } from "react-redux";
import { toggleCartActions } from "../../store/toggleCart";

const CartButton = (props) => {
  const cartQuantity = useSelector(state => state.cart.totalquantity)
  const dispatch = useDispatch();
  const toggleHandler = () => {
    dispatch(toggleCartActions.toggle());
  };
  return (
    <button className={classes.button} onClick={toggleHandler}>
      <span>My Cart</span>
      <span className={classes.badge}>{cartQuantity}</span>
    </button>
  );
};

export default CartButton;
