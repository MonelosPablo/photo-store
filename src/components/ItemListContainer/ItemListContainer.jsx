import { useEffect, useState } from "react";
import ItemList from "../ItemList/ItemList";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../db/db";
import { useParams } from "react-router-dom";

const ItemListContainer = ({ saludo }) => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  const { categoryId } = useParams();

  useEffect(() => {
    const productsRef = collection(db, "photos");

    const q = categoryId
      ? query(productsRef, where("category", "==", categoryId))
      : productsRef;

    getDocs(q)
      .then((res) => {
        const list = res.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        setPhotos(list);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <div>
      <h2>{saludo}</h2>

      {loading ? (
        <h3>Cargando...</h3>
      ) : (
        <ItemList products={photos} />
      )}
    </div>
  );
};

export default ItemListContainer;