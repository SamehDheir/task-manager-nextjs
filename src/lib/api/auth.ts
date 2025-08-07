import { toast } from "react-toastify";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

export async function signup(userData: {
  name: string;
  email: string;
  password: string;
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await res.json();
    
    if (!res.ok) {
      toast.error(data.message || "Signup failed");
      return;
    }

    toast.success("Signup successful 🎉");
    return data;
  } catch (error: any) {
    toast.error(error.message || "Something went wrong during signup");
  }
}

export async function signin(userData: { email: string; password: string }) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(userData),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Failed to signin");
      return;
    }

    toast.success("Signin successful 🎉");
    return data;
  } catch (error: any) {
    toast.error(error.message || "Something went wrong during signin");
  }
}


// Logout

export async function logout() {
  const res = await fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include", 
  });

  if (!res.ok) throw new Error("Logout failed");
  return res.json();
}