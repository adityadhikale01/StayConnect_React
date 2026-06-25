import { redirect } from "react-router-dom";

export async function registerAction({ request }) {
  const formData = await request.formData();

  const userData = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  console.log("User Data:", userData);

  // Example API call
  const response= await fetch("http://localhost:3000/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });
  const data=await response.json();
  console.log(data);
  return redirect("/login");
}