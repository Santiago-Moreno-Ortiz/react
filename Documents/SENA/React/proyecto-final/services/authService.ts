export async function login(email: string, password: string): Promise<any> {
  try {
    const res = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(error || "Error en el login");
    }

    return await res.json();
  } catch (error) {
    if (error instanceof Error) {
      console.error("Login error:", error.message);
      return { error: error.message };
    }

    return { error: "Error desconocido" };
  }
}
