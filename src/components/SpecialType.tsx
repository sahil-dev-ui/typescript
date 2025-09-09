import { useEffect } from "react";

function SpecialType() {
  useEffect(() => {
    // Any type in typescript
    function mess(value: string): void {
      console.log(value);
    }

    mess("any");
    let num: any = 10;
    num = "sahil";
    console.log(num);

    // unknown type in typescript
    mess("unknown");
    let value: unknown = 10;
    value = "kumar";
    console.log(value);

    // never type in typescript
    mess("never");
    function loopForever(): never {
      while (true) {
        // Do stuff endlessly
      }
    }
    loopForever();
  }, []);

  return <div>SpecialType</div>;
}

export default SpecialType;
