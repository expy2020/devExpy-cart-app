import { FaMinus, FaPlus, FaTimes } from "react-icons/fa";
import { useGlobalContext } from "./Context";
const CartItem = ({ id, img, title, price, amount }) => {
  const { remove, increase, decrease } = useGlobalContext();
  const itemTotal = (price * amount).toFixed(2);
  return (
    <article className="cart-items">
      <div className="cart-item">
        <div className="cart-item-details">
          <img src={img} alt={title} />
          <div className="cart-item-info">
            <h5>{title}</h5>
            <span className="item-id">{id}</span>
          </div>
        </div>
        <div className="cart-item-quantity">
          {/* increase amount */}
          <button className="amount-btn" onClick={() => increase(id)}>
            <FaPlus className="amount-icon" />
          </button>
          {/* amount */}
          <span className="amount">{amount}</span>
          {/* decrease amount */}
          <button className="amount-btn" onClick={() => decrease(id)}>
            <FaMinus className="amount-icon" />
          </button>
        </div>
        {/* item price */}
        <div className="cart-item-price">
          <p className="item-price">${price}</p>
        </div>
        {/* item total */}
        <div className="cart-item-total">
          <p className="item-price">${itemTotal}</p>
        </div>
        {/* remove button */}
        <div className="cart-item-remove">
          <button className="remove-btn" onClick={() => remove(id)}>
            <FaTimes />
          </button>
        </div>
      </div>
    </article>
  );
};

export default CartItem;
