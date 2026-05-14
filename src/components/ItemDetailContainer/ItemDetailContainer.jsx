import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../db/db";
import ItemDetail from "../ItemDetail/ItemDetail";

const ItemDetailContainer = () => {
  const [photo, setPhoto] = useState(null);

  const { itemId } = useParams();

  useEffect(() => {
    const docRef = doc(db, "photos", itemId);

    getDoc(docRef)
      .then((res) => {
        setPhoto({
          id: res.id,
          ...res.data()
        });
      })
      .catch((error) => console.log(error));
  }, [itemId]);

  return (
    <div>
      {photo ? (
        <ItemDetail {...photo} />
      ) : (
        <h2>Cargando detalle...</h2>
      )}
    </div>
  );
};

export default ItemDetailContainer;