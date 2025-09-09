// interface FetchQueryKey {
//   queryKey: [string, { url: string; page: number; limit: number }];
// }

type user = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function fetchData(url: string): Promise<user[]> {
  //   const url: string = `https://jsonplaceholder.typicode.com/posts?_page=1&_limit=5`;
  const response = await fetch(url);

  if (!response.ok) throw new Error("Unauthorized or error fetching data");
  const data = await response.json();
  console.log(data);
  return data;
}

// async function Fetchdata({ queryKey }: FetchQueryKey): Promise<user> {
//   const { url } = queryKey[1];
//   console.log("hello", queryKey, url);
//   //   const url: string = `https://jsonplaceholder.typicode.com/posts?_page=1&_limit=5`;
//   const response = await fetch(url);

//   if (!response.ok) throw new Error("Unauthorized or error fetching data");
//   const data = await response.json();
//   console.log(data);
//   return data;
// }

export default fetchData;
