import { useSearchParams } from "react-router-dom";
import Usequery from "../hooks/UseQuery";
import { useDeleteUser } from "../hooks/UseDeleteUser";

type UserType = {
  authProvider: string;
  createdAt: string;
  email: string;
  id: number;
  isAdmin: number;
  updatedAt: string;
  username: string;
  uuid: string;
};

function User() {
  console.log("User");
  const [, setSearchParams] = useSearchParams();

  const { data, isLoading, error } = Usequery();

  const mutation = useDeleteUser();
  const users: UserType[] = data?.data?.users || [];
  console.log(users);
  const page = data?.data?.page || 1;
  const pageSize = data?.data?.pageSize || 10;
  const lastPage = data?.data?.lastPage;

  if (isLoading) return <p>Loading...</p>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  return (
    <>
      <h2>Query Results</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid black",
              padding: "1rem",
              minWidth: "200px",
            }}
          >
            <p>
              <strong>Username:</strong> {user.username}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Admin:</strong> {user.isAdmin ? "Yes" : "No"}
            </p>
            <button>update</button>
            <button
              onClick={() => {
                mutation.mutate(user.uuid);
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => {
            if (page > 1) {
              setSearchParams({
                page: (page - 1).toString(),
                pageSize: pageSize.toString(),
              });
            }
          }}
          disabled={page === 1}
        >
          Prev
        </button>

        <button
          onClick={() => {
            if (page !== lastPage) {
              setSearchParams({
                page: (page + 1).toString(),
                pageSize: pageSize.toString(),
              });
            }
          }}
          disabled={page === lastPage}
        >
          Next
        </button>

        <select
          id="pageSize"
          value={pageSize}
          onChange={(e) => {
            setSearchParams({
              page: "1",
              pageSize: e.target.value,
            });
          }}
        >
          {[1, 2, 5, 10, 15, 20, 25, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>
      </div>
    </>
  );
}

export default User;
