import { GitHubUser } from "@/types/user";
import { useCallback, useState } from "react";
import api from "./api";
import { GitHubRepository } from "@/types/repository";

const useAPIServices = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // No Next.js 15 + Compiler, o useCallback aqui se torna opcional, 
    // mas vamos manter o foco na simplicidade do Axios.

    const getUser = useCallback(async (userName: string): Promise<GitHubUser | null> => {
        setError(null);

        if (!userName) {
            return null;
        }

        setLoading(true);

        try {
            // O Axios já faz o JSON.parse() automaticamente
            const { data } = await api.get<GitHubUser>(`/users/${encodeURIComponent(userName)}`);
            return data;

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error(err)

            if (err.response?.status === 404) {
                setError("User not found");
            } else if (err.response?.status === 403) {
                setError("Search limit reached. Please try again in a few minutes.");
            } else {
                setError("Error on fetching user");
            }

            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const getReposByUser = useCallback(async (userName: string): Promise<GitHubRepository[]> => {
        setError(null);

        if (!userName) {
            return [];
        }

        setLoading(true);

        try {
            const { data } = await api.get<GitHubRepository[]>(`/users/${encodeURIComponent(userName)}/repos`);
            return data;

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error(err);

            setError(
                err.response?.status === 403
                    ? "Search limit reached. Please try again in a few minutes."
                    : "Error on search repositories"
            );

            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    const searchUsers = useCallback(async (search: string): Promise<GitHubUser[]> => {
        setError(null);

        if (!search) {
            return [];
        }

        setLoading(true);

        try {
            // Busca inicial
            // const { data: searchData } = await api.get(`/search/users?q=${encodeURIComponent(search)}&per_page=5`);
            const { data: searchData } = await api.get(`/search/users?q=${encodeURIComponent(search)}`);

            // Busca detalhada (mantendo sua lógica de Bio + Nome)
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const detailPromises = searchData.items.map((user: any) =>
                api.get<GitHubUser>(`/users/${user.login}`).then(res => res.data)
            );

            return await Promise.all(detailPromises);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error(err);

            setError(
                err.response?.status === 403
                    ? "Search limit reached. Please try again in a few minutes."
                    : "Error on search users"
            );

            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    return { loading, error, getUser, getReposByUser, searchUsers };
};

export default useAPIServices;