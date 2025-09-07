import CartItem from "./CartItem";
import { useGlobalContext } from "./Context";


const CartContainer = () => {
  const { cart, clearCart, subtotal } = useGlobalContext();
  const cartArray = Array.from(cart.entries());

  if (cartArray.length === 0) {
    return (
      <section className="cart">
        {/* cart header */}
        <header>
          <h2>cart</h2>
          <h4 className="empty-cart">is currently empty</h4>
        </header>
      </section>
    );
  }
  return (
    <section className="cart">
      {/* cart header */}
      <header>
        <h2>cart</h2>
      </header>

      <div className="cart-container">
        {/* ===== Left Side (Cart Items) ===== */}
        <div>
          {/* Cart Header */}
          <div className="cart-header">
            <h4>Product Details</h4>
            <h4 className="header-quantity">quantity</h4>
            <h4 className="header-price">price</h4>
            <h4 className="header-total">total</h4>
            <h4></h4>
          </div>
          <div>
            {cartArray.map((cartItem) => {
              const [id, item] = cartItem;
              return <CartItem key={id} {...item} />;
            })}
          </div>
        </div>
        {/* ===== Right Side (Summary Section) ===== */}
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <div className="summary-line">
            <span>Delivery</span>
            <span>$17.99</span>
          </div>
          <div className="summary-line">
            <span>Total</span>
            <strong>${subtotal + 17.68}</strong>
          </div>
          <button className="checkout-btn">Checkout</button>

          {/* Payment Methods */}
          <div className="payment-methods">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
              alt="PayPal"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
              alt="Visa"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg"
              alt="Mastercard"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/f0/Stripe_Logo%2C_revised_2016.svg"
              alt="Stripe"
            />
          </div>
        </div>
      </div>

      {/* cart footer */}
      <footer>
        <hr />
        <div>
          <h5 className="cart-total">
            subtotal <span>${subtotal}</span>
          </h5>
        </div>
        <button className="btn btn-hipster" onClick={clearCart}>
          clear cart
        </button>
      </footer>
    </section>
  );
};

export default CartContainer;
