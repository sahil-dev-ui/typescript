import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

function ReactQuery() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [search, setSearch] = useState("rahul");

  function handlePagePrev(): void {
    if (page > 1) setPage((prev) => prev - 1);
  }
  function handlePageNext(): void {
    setPage((prev) => prev + 1);
  }

  async function fetchdata() {
    // const url: string = `http://192.168.1.59:5000/api/admin/getAllUsers?search=${search}&page=${page}&pageSize=${size}`;
    const url: string = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`;
    const response = await fetch(
      url
      //     , {
      //   method: "GET",
      //   headers: {
      //     Authorization:
      //       "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ0ZXN0QHRlc3QuY29tIiwiaXNBZG1pbiI6dHJ1ZSwiaWF0IjoxNzU2OTYyMTM1LCJleHAiOjE3NTY5OTA5MzV9.q1R6LiZCIU7eOSuTjCXUGJCqpNu_OztMM9HK7_HW0Zw", // ← Include JWT here
      //     "Content-Type": "application/json",
      //   },
      // }
    );

    if (!response.ok) throw new Error("Unauthorized or error fetching data");
    const data = await response.json();
    console.log(data);
    return data;
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ["users", page],
    queryFn: fetchdata,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  //   function me(): void {
  //     console.log("hello");
  //     fetch(
  //       `http://192.168.1.59:5000/api/admin/getAllUsers?search=${search}&page=${page}&pageSize=${size}`,
  //       {
  //         method: "GET",
  //         headers: {
  //           Authorization:
  //             "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ0ZXN0QHRlc3QuY29tIiwiaXNBZG1pbiI6dHJ1ZSwiaWF0IjoxNzU2OTYyMTM1LCJleHAiOjE3NTY5OTA5MzV9.q1R6LiZCIU7eOSuTjCXUGJCqpNu_OztMM9HK7_HW0Zw", // ← Include JWT here
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     )
  //       .then((e) => {
  //         if (!e.ok) throw new Error("Unauthorized or error fetching data");
  //         return e.json();
  //       })
  //       .then((e) => console.log(e))
  //       .catch((error) => {
  //         console.error("Fetch error:", error);
  //       });
  //   }
  //   me();
  return (
    <>
      <div>ReactQuery</div>
      {data.map((user) => {
        return (
          <div
            key={user.id}
            style={{ border: "2px solid black", margin: "10px" }}
          >
            {user.id}
            <p>{user.title}</p>
            <p>{user.body}</p>
          </div>
        );
      })}
      <button onClick={handlePagePrev}>prev</button>
      <button onClick={handlePageNext}>next</button>
      <select name="limit" id="limit">
        <option value=""></option>
      </select>
    </>
  );
}

export default ReactQuery;
