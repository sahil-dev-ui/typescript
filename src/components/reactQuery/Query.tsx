import { useState } from "react";
import useQueryData from "../../hooks/QueryData";
import { useSearchParams } from "react-router-dom";

function Query() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchParam, setSearchParam] = useSearchParams();

  const url: string = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`;

  function handlePagePrev(): void {
    if (page > 1) setPage((prev) => prev - 1);
  }
  function handlePageNext(): void {
    if (page * limit < 100) setPage((prev) => prev + 1);
  }

  function handleLimit(e): void {
    setLimit(e.target.value);
  }

  const { data, isLoading, error } = useQueryData({ url, page, limit });

  if (isLoading) return <p>Loading...</p>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  return (
    <>
      <h2>Query</h2>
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

export default Query;
