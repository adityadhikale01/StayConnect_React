const token = localStorage.getItem("token");
const API_URL = import.meta.env.VITE_API_URL;
export async function  ProfiledataLoader() {
try{
const response = await fetch(
  `${API_URL}/users/profile`,
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);
const data = await response.json();
console.log(data);
return data;

}catch(error){
  if (error instanceof Response) {
    throw error;
  }
  // Server unreachable / network error
  throw new Error("Server is currently unavailable. Please try again later.");
}
}