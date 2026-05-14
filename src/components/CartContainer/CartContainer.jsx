import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";

const CartContainer = () => {
  const { cart, clearCart } = useContext(CartContext);

  return (
    <div
      style={{
        padding: "40px"
      }}
    >
      <h1
        style={{
          marginBottom: "30px"
        }}
      >
        Carrito
      </h1>

      {cart.length === 0 ? (
        <h2>El carrito está vacío</h2>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            style={{
              marginBottom: "20px",
              padding: "20px",
              backgroundColor: "#1a1a1a",
              borderRadius: "10px"
            }}
          >
            <h3>{item.title}</h3>

            <p>${item.price}</p>
          </div>
        ))
      )}

      <button onClick={clearCart}>
        Vaciar carrito
      </button>
      <Link to="/checkout">
        <button>Finalizar compra</button>
      </Link>
    </div>
  );
};

export default CartContainer;