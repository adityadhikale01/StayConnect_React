import { redirect } from "react-router-dom";

export async function loginAction({ request }) {
  const formData = await request.formData();

  const loginData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  console.log("Login Data:", loginData);

  
  const response = await fetch(
    "http://localhost:3000/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    }
  );
  const data = await response.json();
  console.log(data);
  if(data.success===false){
    return redirect("/register");
  }
  localStorage.setItem("token", data.token);
  return redirect("/");
/*
  localStorage.setItem("token", data.token);
  */

  return redirect("/");
}