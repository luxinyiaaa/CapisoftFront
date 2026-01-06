export default function Message() {
  function handleClick() {
    console.log("Button click");
  }
  return (
    <div>
      <button onClick={handleClick}>click here to get messgae</button>
    </div>
  );
}
