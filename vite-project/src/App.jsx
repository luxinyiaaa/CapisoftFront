import Hello from "./component/Hello";
import Fruits from "./component/Fruits";
import ConditionalComponent from "./component/ConditionalComponent";
import Message from "./component/Message";
import Counter from "./component/Counter";
import Form from "./component/Form";

function App() {
  const person = {
    name: "Rob",
    message: "Hi there",
    seatNumbers: [1, 4, 7],
  };
  return (
    <div className="App">
      <Hello person={person} />
      <Fruits />
      <ConditionalComponent />
      <Message />
      <Counter />
      <Form />
    </div>
  );
}

export default App;
