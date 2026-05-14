import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import "./ItemDetail.css";
import ItemCount from "../ItemCount/ItemCount";

const ItemDetail = ({
  title,
  image,
  price,
  description,
  category,
  stock
}) => {
  const { addItem } = useContext(CartContext);

  const handleBuy = () => {
    addItem({
      title,
      price
    });
  };

  return (
    <div className="detail-container">
      <img src={image} alt={title} />

      <div className="detail-info">
        <h1>{title}</h1>

        <h3>{category}</h3>

        <p>{description}</p>

        <h2>${price}</h2>
      <ItemCount stock={stock}/>
        {
      stock > 0 ? (
          <button onClick={handleBuy}>
            Comprar
          </button>
        ) : (
          <h2
            style={{
              color: "red"
            }}
          >
            Sin stock
          </h2>
        )
      }
      </div>
    </div>
  );
};

export default ItemDetail;