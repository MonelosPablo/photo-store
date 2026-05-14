import Item from "../Item/Item";

const ItemList = ({ products }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "30px",
        padding: "40px"
      }}
    >
      {products.map((photo) => (
        <Item key={photo.id} {...photo} />
      ))}
    </div>
  );
};

export default ItemList;