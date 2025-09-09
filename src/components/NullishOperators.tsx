import { useEffect } from "react";

function NullishOperators() {
  useEffect(() => {
    function mess(value: string): void {
      console.log(value);
    }

    // ?? — Nullish Coalescing
    mess("?? — Nullish Coalescing");
    let val: any = null;
    const firstName = val ?? "sahil";
    console.log(firstName);
    val = "hello";
    const value = val ?? "sahil";
    console.log(value);

    // ! — Non-Null Assertion
    mess("! — Non-Null Assertion");
    let name: string | undefined;
    name = "sahil";
    console.log(name!.toUpperCase());
  }, []);
  return <div>NullishOperators</div>;
}

export default NullishOperators;
