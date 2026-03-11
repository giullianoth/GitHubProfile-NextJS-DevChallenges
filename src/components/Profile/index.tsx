"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Profile.module.css";
import type { GitHubUser } from "@/types/user";
import Loading from "../Loading";
import useAPIServices from "@/services/api-services";

type Props = {
    userName: string;
    initialUser: string;
};

const Profile = ({ userName, initialUser }: Props) => {
    const [currentUser, setCurrentUser] = useState<GitHubUser | null>(null);
    const { loading, error, getUser } = useAPIServices();

    useEffect(() => {
        const fetchUser = async (name: string) => {
            const data = await getUser(name);
            setCurrentUser(data);
        };

        // Busca o usuário inicial ou o pesquisado
        fetchUser(userName || initialUser);
    }, [userName, initialUser, getUser]);

    if (loading) {
        return <Loading className={styles.profile__info} />;
    }

    if (error) {
        return <p className={`container ${styles.profile__info}`}>{error}</p>;
    }

    if (!currentUser) {
        return null;
    }

    return (
        <section className={styles.profile}>
            <div className="container">
                <div className={styles.profile__details}>
                    <div className={styles.profile__photo}>
                        {currentUser.avatar_url && (
                            <a href={currentUser.html_url} target="_blank" rel="noopener noreferrer">
                                <Image
                                    src={currentUser.avatar_url}
                                    alt={currentUser.name || currentUser.login}
                                    priority // Carrega esta imagem mais rápido (LCP)
                                    width={120} // Ajuste conforme seu CSS
                                    height={120} />
                            </a>
                        )}
                    </div>

                    <div className={styles.profile__stats}>
                        <div className={styles.profile__statusCard}>
                            <span>Followers</span>
                            <span>{currentUser.followers}</span>
                        </div>
                        <div className={styles.profile__statusCard}>
                            <span>Following</span>
                            <span>{currentUser.following}</span>
                        </div>
                        {currentUser.location && (
                            <div className={styles.profile__statusCard}>
                                <span>Location</span>
                                <span>{currentUser.location}</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.profile__user}>
                    <header className={styles.profile__userName}>
                        <h1>
                            <a href={currentUser.html_url} target="_blank" rel="noopener noreferrer">
                                {currentUser.name || currentUser.login}
                            </a>
                        </h1>
                    </header>

                    {currentUser.bio && (
                        <p className={styles.profile__userBio}>
                            <a href={currentUser.html_url} target="_blank" rel="noopener noreferrer">
                                {currentUser.bio}
                            </a>
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Profile;