const API_URL = import.meta.env.VITE_API_URL;

// Solicitud al endpoint de prueba
export const getHello = async () => {
  const response = await fetch(`${API_URL}/hello`);

  if (!response.ok) {
    throw new Error("Error de conexión con el backend");
  }

  return response.json();
};