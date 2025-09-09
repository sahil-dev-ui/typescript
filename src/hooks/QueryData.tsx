import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

interface User {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// API Fetch Function
const fetchUsers = async (page: string, limit: string): Promise<User[]> => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const url = `${baseUrl}?_page=${page}&_limit=${limit}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error ${response.status}: Failed to fetch users`);
  }

  return await response.json();
};

// Main Hook
const useUsersQuery = () => {
  const [searchParams] = useSearchParams();

  const page = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "10";

  return useQuery({
    queryKey: ["users", { page, limit }],
    queryFn: () => fetchUsers(page, limit),
  });
};

export default useUsersQuery;

// import { useQuery } from "@tanstack/react-query";
// import { useSearchParams } from "react-router-dom";

// function useQueryData() {
//   console.log("hello");
//   type user = {
//     userId: number;
//     id: number;
//     title: string;
//     body: string;
//   };

//   const [searchParams, setSearchParams] = useSearchParams();

//   // Read from URL
//   const page = searchParams.get("page") || "1";
//   const limit = searchParams.get("limit") || "10";

//   async function fetchData(): Promise<user[]> {
//     console.log(page, limit);
//     const baseUrl = import.meta.env.VITE_BASE_URL;
//     const url = `${baseUrl}?_page=${page}&_limit=${limit}`;
//     console.log("Fetching from:", url);
//     const response = await fetch(url);

//     if (!response.ok) throw new Error("Unauthorized or error fetching data");
//     const data = await response.json();
//     console.log(data);
//     return data;
//   }

//   return useQuery({
//     queryKey: ["users", { page, limit }],
//     queryFn: fetchData,
//   });
// }

// export default useQueryData;
