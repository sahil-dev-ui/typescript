import { useEffect } from "react";

function PickOmit() {
  useEffect(() => {
    type User = {
      id: number;
      name: string;
      email: string;
      password: string;
    };
    //   pick type
    console.log("\nPick type");
    type username = Pick<User, "name" | "email">;
    const person: username = { name: "sahil", email: "sahilkumar022@jkl.com" };
    console.log(person);

    //   Omit type
    console.log("\nOmit type");
    type username1 = Omit<User, "name" | "email">;
    const person1: username1 = { id: 1, password: "s022@jklm" };
    console.log(person1);
  }, []);
  return <div>PickOmit</div>;
}

export default PickOmit;
