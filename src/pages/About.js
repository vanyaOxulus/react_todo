import {useDispatch, useSelector} from "react-redux"
import { decrement, increment, incrementByAmount } from "../redux/counter/counterSlice";
import { counterSelector } from "../redux/counter/counterSelectors";

const About = () => {
  const dispatch = useDispatch()
  const counterValue = useSelector(counterSelector);
  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  const handleIncrementByAmount = (amount) => {
    dispatch(incrementByAmount(amount))
  };

  return (
    <>
      <h1>About</h1>
      <p>{counterValue}</p>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={() => handleIncrementByAmount(5)}>
        incrementByAmount
      </button>
    </>
  );
};

export default About;
