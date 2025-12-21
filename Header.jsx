import { useState } from "react";
import logoHeader from "/images/logo.svg";
import { MdOutlineNightlight } from "react-icons/md";
import MainContent from "./MainContent";


const Header = () => {
  const [colorMode, setColorMode] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  const buttonStyle = (type) =>
    activeFilter === type
      ? "rounded-4xl bg-red-600 px-6 py-2 text-lg sm:text-xl cursor-pointer"
      : "rounded-4xl bg-[#003049] px-6 py-2 text-lg sm:text-xl cursor-pointer";

  return (
    <main className="bg-[#0D0630] min-h-screen min-w-screen p-6 sm:p-10">
      <header
        className={
          colorMode
            ? "bg-[#ACADBC] max-w-6xl mx-auto rounded-2xl px-6 py-4 flex items-center justify-between"
            : "bg-white max-w-6xl mx-auto rounded-2xl px-6 py-4 flex items-center justify-between"
        }
      >
        <img src={logoHeader} alt="logo" className="h-8" />

        <MdOutlineNightlight
          className={`text-3xl sm:text-4xl cursor-pointer w-10 h-10 rounded-lg ${
            colorMode ? "bg-[#001524] brightness-200" : "bg-white"
          }`}
          onClick={() => setColorMode(!colorMode)}
        />
      </header>

      <section className="max-w-6xl mx-auto mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between text-white">
        <h1 className="font-bold font-mono text-3xl sm:text-4xl lg:text-5xl">
          Extensions List
        </h1>

        <div className="flex gap-3 flex-wrap">
          <button
            className={buttonStyle("all")}
            onClick={() => setActiveFilter("all")}
          >
            All
          </button>

          <button
            className={buttonStyle("active")}
            onClick={() => setActiveFilter("active")}
          >
            Active
          </button>

          <button
            className={buttonStyle("inactive")}
            onClick={() => setActiveFilter("inactive")}
          >
            Inactive
          </button>
        </div>
      </section>

      <MainContent  colorMode={colorMode}
        activeFilter={activeFilter}/>
    </main>
  );
};

export default Header;
