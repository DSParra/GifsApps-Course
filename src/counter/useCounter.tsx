import { useState } from "react";

interface props {
  initialValue: number;
}

export const useCounter = ({ initialValue = 10 }: props) => {
  const [counter, setCounter] = useState(initialValue);

  const handleAdd = () => {
    setCounter(counter + 1);
  };
  const handleSubstract = () => {
    setCounter((prevState) => prevState - 1);
  };
  const handleReset = () => {
    setCounter(initialValue);
  };

  return {
    //values
    counter,

    //actions
    handleAdd,
    handleSubstract,
    handleReset,
  };
};
