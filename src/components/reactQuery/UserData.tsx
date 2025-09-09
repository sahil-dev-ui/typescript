import { useSearchParams } from "react-router-dom";
import useQueryData from "../../hooks/QueryData";

function UserData() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read from URL
  const page = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "10";

  function handleLimit(e: React.ChangeEvent<HTMLSelectElement>): void {
    const newLimit = e.target.value;
    setSearchParams({ page: "1", limit: newLimit }); // reset to page 1
  }

  const { data, isLoading, error } = useQueryData();
  console.log(data);

  if (isLoading) return <p>Loading...</p>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  type user = {
    userId: number;
    id: number;
    title: string;
    body: string;
  };

  return (
    <>
      <h2>Query</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.map((user: user) => {
          console.log(user);
          return (
            <div
              key={user.id}
              style={{
                border: "2px solid black",
                margin: "10px",
                width: "300px",
                padding: "10px",
                textTransform: "capitalize",
              }}
            >
              <p>{user.id}</p>
              <p>{user.title}</p>
              <p>{user.body}</p>
            </div>
          );
        })}
      </div>
      <button
        onClick={() => {
          if (Number(page) > 1)
            setSearchParams({
              page: String(Number(page) - 1),
              limit: limit,
            });
        }}
        disabled={Number(page) === 1}
      >
        Prev
      </button>
      <button
        onClick={() => {
          if (Number(page) * Number(limit) < 100) {
            setSearchParams({
              page: String(Number(page) + 1),
              limit: limit,
            });
          }
        }}
        disabled={Number(page) * Number(limit) === 100}
      >
        Next
      </button>
      <select name="limit" id="limit" onChange={handleLimit} value={limit}>
        {[5, 10, 15, 20, 25, 50, 100].map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </>
  );
}

export default UserData;
