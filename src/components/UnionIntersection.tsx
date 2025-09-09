import { useEffect } from "react";

function UnionIntersection() {
  useEffect(() => {
    //   Union Types |
    console.log("\nUnion Types |");
    type name = string | undefined;
    const user: name = "sahil";
    console.log(user);

    // Intersection Types &
    console.log("\nIntersection Types &");
    type a = { name: string } & { age: number };
    const username: a = { name: "sahil", age: 20 };
    console.log(username);
    console.log(username.name, username.age);

    // Intersection Types in interface using extends
    console.log("\nIntersection Types in interface using extends");
    interface A {
      name: string;
    }

    interface B {
      age: number;
    }

    interface C extends A, B {}
    const person: C = {
      name: "sahil",
      age: 22,
    };
    console.log(person);
    console.log(person.name, person.age);

    // Intersection Types in interface using declaration
    console.log("\nIntersection Types in interface using declaration");
    interface D {
      name: string;
    }

    interface D {
      age: number;
    }

    const person1: D = {
      name: "sahil",
      age: 21,
    };
    console.log(person1);
    console.log(person1.name, person1.age);
  }, []);

  return <div>UnionIntersection</div>;
}

export default UnionIntersection;
