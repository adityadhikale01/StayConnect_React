export async function  ProfiledataLoader() {
    

const token = localStorage.getItem("token");

const response = await fetch(
  "http://localhost:3000/profile",
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);
const data = await response.json();
console.log(data);
return data;
}