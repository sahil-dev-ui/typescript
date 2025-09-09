import { useEffect, useState, useRef } from "react";

function TypescriptDatatype() {
  function handleNumber(): void {
    const num: number = 11;
    console.log(num);
  }

  function handleString(): void {
    const str: string = "hello";
    console.log(str);
  }

  function handleBoolean(): void {
    const check: boolean = true;
    console.log(check);
  }
  function handleNull(): void {
    const value: null = null;
    console.log(value);
  }
  function handleUndefined(): void {
    const value: undefined = undefined;
    console.log(value);
  }

  const handleFunctionType = (): number => {
    console.log("FunctionType");
    setFunction_type((prev) => prev + 1);
    return 10;
  };

  function value(): string {
    return "hello string";
  }

  const [function_type, setFunction_type] = useState<number>(0);
  const renderCount = useRef<number>(0);
  useEffect(() => {
    renderCount.current += 1;

    if (renderCount.current <= 2) {
      // Skip effect for first two renders
      return;
    }
    console.log(function_type);
    console.log(typeof function_type);
    console.log(value());
    console.log(typeof handleFunctionType);
  }, [function_type]);

  function handleObject(): void {
    interface User {
      name: string;
      age: number;
      adult: boolean;
    }

    const user: User = {
      name: "sahil",
      age: 22,
      adult: true,
    };

    console.log(user);
    console.log(typeof user);
  }

  return (
    <>
      <div>hello</div>
      <button onClick={handleNumber}>number</button>
      <button onClick={handleString}>string</button>
      <button onClick={handleBoolean}>boolean</button>
      <button onClick={handleNull}>null</button>
      <button onClick={handleUndefined}>undefined</button>
      <button onClick={handleFunctionType}>FunctionType</button>
      <button onClick={handleObject}>Object</button>
    </>
  );
}
export default TypescriptDatatype;
