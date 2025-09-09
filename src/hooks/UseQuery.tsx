import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

type user = {
  authProvider: string;
  createdAt: string;
  email: string;
  id: number;
  isAdmin: number;
  updatedAt: string;
  username: string;
  uuid: string;
};

interface userData {
  data: {
    users: user[];
    page: number;
    pageSize: number;
    lastPage: number;
    total: number;
  };
  message: string;
  status: number;
  success: boolean;
}

type QueryParams = {
  page: string;
  pageSize: string;
  search: string;
};

// API Fetch Function
const fetchUsers = async ({
  page,
  pageSize,
  search,
}: QueryParams): Promise<userData> => {
  const baseUrl = import.meta.env.VITE_URL;
  const url = `${baseUrl}search=${search}&page=${page}&pageSize=${pageSize}`;
  console.log("url", url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBkZXYuY29tIiwiaXNBZG1pbiI6dHJ1ZSwiaWF0IjoxNzU3MzA2MTMxLCJleHAiOjE3NTczMzQ5MzF9.wTAj6xN38QIwwS0nGqDDPfET45Ht_BeNSmHcRWUu-gE",
      "Content-type": "application/json",
    },
  });
  console.log("fetched");
  const data: userData = await response.json();
  if (!response.ok) {
    throw new Error(
      `Error ${response.status} ${data?.message || "Unknown error"}`
    );
  }
  console.log("fetch", data);

  return data;
};

// Main Hook
const Usequery = () => {
  const [searchParams] = useSearchParams();
  const queryParamsData: QueryParams = {
    page: searchParams.get("page") || "1",
    pageSize: searchParams.get("pageSize") || "10",
    search: searchParams.get("search") || "",
  };

  return useQuery({
    queryKey: ["users", queryParamsData],
    queryFn: () => fetchUsers(queryParamsData),
  });
};

export default Usequery;
