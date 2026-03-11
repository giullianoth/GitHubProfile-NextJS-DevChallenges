import axios from "axios";

const GITHUB_TOKEN = process.env.NEXT_PUBLIC_GITHUB_TOKEN;

const api = axios.create({
    baseURL: "https://api.github.com",
    headers: {
        "Accept": "application/vnd.github+json",
        ...(GITHUB_TOKEN && { "Authorization": `Bearer ${GITHUB_TOKEN}` })
    }
});

export default api;