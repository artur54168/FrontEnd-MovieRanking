import Navbar from "./components/Navbar";
import MovieGrid from "./components/MovieGrid";
import CategoryTabs from "./components/CategoryTabs";
import Footer from "./components/Footer";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@100;300;400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      <div className="layout-container flex flex-col min-h-screen">
        
        
        <Navbar search={search} setSearch={setSearch} />

        <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 lg:px-20 py-10">
          <h1 className="text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Global Top Rankings
          </h1>

          <CategoryTabs />

          <MovieGrid search={search} />

        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;