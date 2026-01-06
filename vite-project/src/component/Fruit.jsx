export default function Fruit({ name, price, soldOut }) {
  return (
    <>
      {/* {name} {price} */}
      {price > 5 ? (
        <li>
          {name} {price} {soldOut ? "soldOut" : ""}
        </li>
      ) : (
        ""
      )}
    </>
  );
}
