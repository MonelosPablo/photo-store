import { Link } from "react-router-dom";
import "./Item.css";

const Item = ({ id, title, price, image }) => {
  return (
    <div className="photo-card">
      <img src={image} alt={title} />

      <div className="photo-info">
        <h3>{title}</h3>

        <p>${price}</p>

        <Link to={`/item/${id}`}>
          <button>Ver detalle</button>
        </Link>
      </div>
    </div>
  );
};

export default Item;