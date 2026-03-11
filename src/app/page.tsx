"use client"; // Essencial para usar useState e useEffect

import { useState } from "react";
import Header from "@/components/Header";
import Profile from "@/components/Profile";
import Repositories from "@/components/Repositories";
import Footer from "@/components/Footer";

const DEBOUNCE_TIMEOUT = 500;
const INITIAL_USER = "github";

export default function Home() {
  const [userName, setUserName] = useState<string>(INITIAL_USER);

  const handleSelectUser = (selectedLogin: string) => {
    setUserName(selectedLogin);
  };

  return (
    <>
      <Header 
        onSelectUser={handleSelectUser} 
        debounceTimeout={DEBOUNCE_TIMEOUT} />

      <main>
        {/* Profile e Repositories reagirão à mudança do userName */}
        <Profile 
          userName={userName} 
          initialUser={INITIAL_USER} />
        
        <Repositories 
          userName={userName} 
          debounceTimeout={DEBOUNCE_TIMEOUT} 
          initialUser={INITIAL_USER} />
      </main>

      <Footer />
    </>
  );
}