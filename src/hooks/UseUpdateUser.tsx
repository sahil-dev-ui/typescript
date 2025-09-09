import { useMutation } from "@tanstack/react-query";
type User = {
  authProvider: string;
  createdAt: string;
  email: string;
  id: number;
  isAdmin: number;
  updatedAt: string;
  username: string;
  uuid: string;
};

const updateUser=async (user:User):Promise<any>=>{
  const url = `https://mindinmotion-backend.internal-test-server.jocapps.eu/api/admin/updateUser/${user.uuid}`;
// http://192.168.1.59:5000/api/admin/updateUser/74GyU6UUXYTg4Q2Nx2Oe5QdNDzc2
  console.log("fetching...");

  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBkZXYuY29tIiwiaXNBZG1pbiI6dHJ1ZSwiaWF0IjoxNzU3MzA2MTMxLCJleHAiOjE3NTczMzQ5MzF9.wTAj6xN38QIwwS0nGqDDPfET45Ht_BeNSmHcRWUu-gE",
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to delete post");
  }

  return data;
}

export const useUpdateUser(user:User)=>{
    return useMutation({
    mutationFn: () => updateUser(user),
  });
};