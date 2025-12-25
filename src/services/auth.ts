// services/auth.ts

const BASE_URL = "http://127.0.0.1:8000/api"; 

export const apiLogin = async (email: string, password: string) => {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) throw new Error("Login failed");
  return response.json();
};

export const apiSignup = async (name: string, email: string, password: string) => {
  const res = await fetch("http://127.0.0.1:8000/api/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  // لو في خطأ من السيرفر → نطبع الرد
  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    console.error("Signup Error:", errorData);
    throw new Error("Signup failed");
  }

  //  الرد الصحيح
  return res.json();
};

