import { useMutation } from "@tanstack/react-query";
const deleteUser = async (uid: string): Promise<any> => {
  const url = `https://mindinmotion-backend.internal-test-server.jocapps.eu/api/admin/deleteUser/test-${uid}-123`;

  console.log("delete...");

  const response = await fetch(url, {
    method: "DELETE",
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
  console.log(data);
  return data;
};

export const useDeleteUser = () => {
  return useMutation({
    mutationFn: (uid: string) => deleteUser(uid),
  });
};
