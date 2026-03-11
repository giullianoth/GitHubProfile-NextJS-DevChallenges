"use client";

import { useEffect, useState } from "react";
import Repository from "../Repository";
import styles from "./Repositories.module.css";
import type { GitHubRepository } from "@/types/repository";
import Loading from "../Loading";
import useAPIServices from "@/services/api-services";

const MAX_REPOS_TO_SHOW = 4;

type Props = {
    userName: string;
    debounceTimeout: number;
    initialUser: string;
};

const Repositories = ({ userName, debounceTimeout, initialUser }: Props) => {
    const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
    const [viewAll, setViewAll] = useState<boolean>(false);
    const { loading, error, getReposByUser } = useAPIServices();

    const filteredRepos = repositories.filter(
        (_, index) => viewAll || index < MAX_REPOS_TO_SHOW
    );

    useEffect(() => {
        let isMounted = true;

        const fetchRepos = async (name: string) => {
            const data = await getReposByUser(name);
            if (isMounted) {
                setRepositories(data);
            }
        };

        const delayDebounceFn = setTimeout(() => {
            setViewAll(false);
            fetchRepos(userName || initialUser);
        }, debounceTimeout);

        return () => {
            isMounted = false;
            clearTimeout(delayDebounceFn);
        };
    }, [userName, initialUser, debounceTimeout, getReposByUser]);

    return (
        <section className={styles.repos}>
            <div className="container">
                {loading ? (
                    <Loading />
                ) : error ? (
                    <p>{error}</p>
                ) : filteredRepos.length > 0 ? (
                    <>
                        <div className={styles.repos__list}>
                            {filteredRepos.map((repo) => (
                                <Repository key={repo.id} repository={repo} />
                            ))}
                        </div>

                        {!viewAll && repositories.length > MAX_REPOS_TO_SHOW && (
                            <p className={styles.repos__view}>
                                <button
                                    className="button clear"
                                    onClick={() => setViewAll(true)}>
                                    <strong>View all repositories</strong>
                                </button>
                            </p>
                        )}
                    </>
                ) : (
                    <p>No repositories yet.</p>
                )}
            </div>
        </section>
    );
};

export default Repositories;