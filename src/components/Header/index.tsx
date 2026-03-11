"use client";

import React, { FormEvent, useEffect, useState } from "react";
import Image from "next/image"; // Componente de otimização de imagem
import { VscClose } from "react-icons/vsc";
import type { GitHubUser } from "@/types/user";
import Loading from "../Loading";
import styles from "./Header.module.css";
import useAPIServices from "@/services/api-services";

type Props = {
    onSelectUser: (value: string) => void;
    debounceTimeout: number;
};

const Header = ({ onSelectUser, debounceTimeout }: Props) => {
    const [search, setSearch] = useState<string>("");
    const [users, setUsers] = useState<GitHubUser[]>([]);
    const { loading, error, searchUsers } = useAPIServices();

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (search) {
                const data = await searchUsers(search);
                setUsers(data);
            } else {
                setUsers([]);
            }
        }, debounceTimeout);

        return () => clearTimeout(delayDebounceFn);
    }, [search, searchUsers, debounceTimeout]);

    const handleSelectOnSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (users.length) {
            onSelectUser(users[0].login);
            setUsers([]);
            setSearch("");
        }
    };

    const handleSelectOnClick = (userName: string) => {
        onSelectUser(userName);
        setUsers([]);
        setSearch("");
    };

    return (
        <header className={styles.header}>
            <div className="container">
                <form className={styles.header__search} onSubmit={handleSelectOnSubmit}>
                    <Image
                        src={"/images/Search.svg"}
                        alt="Search Icon"
                        width={24}
                        height={24}
                        className="image-as-icon" />

                    <input
                        autoComplete="off"
                        type="text"
                        name="search"
                        placeholder="username"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)} />

                    {search && (
                        <>
                            <span
                                className={styles.header__searchClose}
                                title="Clear"
                                onClick={() => setSearch("")} >
                                <VscClose />
                            </span>

                            <div className={styles.header__results}>
                                {loading ? (
                                    <Loading
                                        small
                                        className={`${styles.header__result} ${styles.info}`} />
                                ) : error ? (
                                    <p className={`${styles.header__result} ${styles.info}`}>
                                        {error}
                                    </p>
                                ) : users.length ? (
                                    users.map((user) => (
                                        <div
                                            key={user.id}
                                            className={styles.header__result}
                                            onClick={() => handleSelectOnClick(user.login)} >
                                            {/* Imagem otimizada pelo Next.js */}
                                            <Image
                                                src={user.avatar_url}
                                                alt={user.name || user.login}
                                                width={80} // Defina o tamanho que você usa no CSS
                                                height={80}
                                                className={styles.avatarImage} />

                                            <div className={styles.header__resultInfo}>
                                                <p className={styles.header__resultName}>
                                                    <strong>{user.name || user.login}</strong>
                                                </p>
                                                {user.bio && (
                                                    <p className={styles.header__resultBio}>
                                                        {user.bio}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className={`${styles.header__result} ${styles.info}`}>
                                        No results
                                    </p>
                                )}
                            </div>
                        </>
                    )}
                </form>
            </div>
        </header>
    );
};

export default Header;