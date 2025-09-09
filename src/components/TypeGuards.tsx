import { useEffect } from "react";

function TypeGuards() {
  useEffect(() => {
    // Type Guards
    // const id: string | number = 2;
    // if (typeof id === "string") {
    //   console.log(id.toUpperCase()); // TypeScript knows it's a string here
    // } else {
    //   console.log(id.toFixed(2)); // TypeScript knows it's a number here
    // }

    console.log("\nType Guards");
    function doSomething(x: string | number) {
      if (typeof x === "string") {
        console.log(x.toUpperCase()); // TypeScript knows it's a string here
      } else {
        console.log(x.toFixed(2)); // TypeScript knows it's a number here
      }
    }

    doSomething("sahil");
    doSomething(22);

    // Type Assertions
    console.log("\nType assertions");
    const data: unknown = "Hello, TypeScript!";
    const str = data as string;
    console.log(typeof str, str);
    const str1 = data as number;
    console.log(typeof str1, str1);
  }, []);
  return <div>TypeGaurds</div>;
}

export default TypeGuards;
