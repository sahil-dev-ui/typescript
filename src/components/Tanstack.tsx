import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

function Tanstack() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  function handlePagePrev(): void {
    if (page > 1) setPage((prev) => prev - 1);
  }
  function handlePageNext(): void {
    if (page * limit < 100) setPage((prev) => prev + 1);
  }

  function handleLimit(e): void {
    setLimit(e.target.value);
  }

  async function fetchdata() {
    const url: string = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`;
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
    queryKey: ["users", { page, limit }],
    queryFn: fetchdata,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  return (
    <>
      <h2>ReactQuery</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.map((user) => {
          return (
            <div
              key={user.id}
              style={{
                border: "2px solid black",
                margin: "10px",
                width: "300px",
              }}
            >
              {user.id}
              {/* {user.userId} */}
              <p>{user.title}</p>
              <p>{user.body}</p>
            </div>
          );
        })}
      </div>
      <button onClick={handlePagePrev}>prev</button>
      <button onClick={handlePageNext}>next</button>
      <select name="limit" id="limit" onChange={handleLimit} value={limit}>
        {[5, 10, 15, 20, 25, 50, 100].map((item) => {
          return (
            <option key={item} value={item}>
              {item}
            </option>
          );
        })}
      </select>
    </>
  );
}

export default Tanstack;
