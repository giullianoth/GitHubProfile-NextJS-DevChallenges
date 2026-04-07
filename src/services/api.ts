import axios from "axios";

const GITHUB_TOKEN = process.env.NEXT_PUBLIC_GITHUB_TOKEN;

const api = axios.create({
    baseURL: "https://api.github.com",
    headers: GITHUB_TOKEN
        ? {
            common: {
                "Accept": "application/vnd.github+json",
                "Authorization": `Bearer ${GITHUB_TOKEN}`
            }
        }
        : {}
});

// Interceptor para lidar com Token Expirado/Inválido
api.interceptors.response.use(
    (response) => response, // Se a resposta for OK, apenas retorna
    async (error) => {
        const originalRequest = error.config;

        // Se o erro for 401 e ainda não tentamos o "retry"
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true; // Marca para não entrar em loop infinito

            console.warn("Invalid or expired token. Trying a public refetch...");

            // Remove o header de autorização desta requisição específica
            originalRequest.headers["Authorization"] = undefined;

            // Tenta a requisição novamente com a config atualizada
            return api(originalRequest);
        }

        return Promise.reject(error);
    }
);

export default api;