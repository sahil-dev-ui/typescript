import { useMutation } from "@tanstack/react-query";

export type userDataType = {
  username: string;
  email: string;
  passwordHash: string;
};

const createUser = async (userData: userDataType): Promise<any> => {
  const url =
    "https://mindinmotion-backend.internal-test-server.jocapps.eu/api/admin/createUser";

  console.log("fetching...", userData);

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBkZXYuY29tIiwiaXNBZG1pbiI6dHJ1ZSwiaWF0IjoxNzU3MzA2MTMxLCJleHAiOjE3NTczMzQ5MzF9.wTAj6xN38QIwwS0nGqDDPfET45Ht_BeNSmHcRWUu-gE",
    },
    body: JSON.stringify(userData),
  });
  console.log("fetched!");
  if (!response.ok) {
    throw new Error("Failed to create user");
  }

  const data = await response.json();
  console.log(data);
  return data;
};

export const useCreateUser = () => {
  return useMutation({
    mutationFn: (newUser: userDataType) => createUser(newUser),
  });
};
