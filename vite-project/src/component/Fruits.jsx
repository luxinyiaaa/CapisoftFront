import Fruit from "./Fruit";
export default function Fruits() {
  const Fruits = [
    { name: "apple", price: 7, soldOut: true },
    { name: "Mango", price: 7, soldOut: false },
    { name: "Orange", price: 7, soldOut: true },
    { name: "Banana", price: 7, soldOut: false },
  ];
  return (
    <div>
      <ul>
        {Fruits.map((fruit) => (
          <Fruit
            key={fruit.name}
            name={fruit.name}
            price={fruit.price}
            soldOut={fruit.soldOut}
          />
        ))}
      </ul>
    </div>
  );
}
