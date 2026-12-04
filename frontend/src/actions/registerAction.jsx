import { redirect } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export async function registerAction({ request }) {
  const formData = await request.formData();
  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirect");

  const userData = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  try {
    const response = await fetch(`${API_URL}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (response.status === 400) {
      const errorData = await response.json();
      errorData.succesfulRedirect = false;
      return errorData;
    }

    if (!response.ok) {
      throw new Response("Something went wrong", {
        status: response.status,
      });
    }

    await response.json();
    const loginTarget = redirectTo
      ? `/login?registered=true&redirect=${encodeURIComponent(redirectTo)}`
      : "/login?registered=true";
    return redirect(loginTarget);
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    throw new Error("Server is currently unavailable. Please try again later.", {
      cause: error,
    });
  }
}
