import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../db/db";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  const order = {
    buyer: {
      name,
      phone,
      email
    },

    items: cart,

    total: cart.reduce(
      (acc, item) => acc + item.price,
      0
    ),
    date: new Date()

  };

  try {
    const ordersRef = collection(db, "orders");

    const docAdded = await addDoc(
      ordersRef,
      order
    );

    alert(
      `Compra realizada con éxito. ID: ${docAdded.id}`
    );

    clearCart();
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div
      style={{
        padding: "40px"
      }}
    >
      <h1>Checkout</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "400px",
          marginTop: "30px"
        }}
      >
        <input
          type="text"
          placeholder="Nombre"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Teléfono"
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          Comprar
        </button>
      </form>
    </div>
  );
};

export default Checkout;