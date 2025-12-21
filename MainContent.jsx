import { useState, useEffect } from "react";


const MainContent = ({colorMode}) => {
  const [extensions, setExtensions] = useState([])

  useEffect(() => {
    async function fetchExtensionData() {
      try {
        const response = await fetch("/data.json");
        const data = await response.json();
        setExtensions(data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchExtensionData();
  }, []);

  const removeContainer = (id) => {
    setExtensions((prev) =>
      prev.filter((ext) => ext.id !== id)
    );
  };

  const toggleExtension = (id) => {
    setExtensions((prev) =>
      prev.map((ext) =>
        ext.id === id
          ? { ...ext, isActive: !ext.isActive }
          : ext
      )
    );
  };

  return (
    <ul className="m-10 flex gap-6 flex-wrap justify-center">
      {extensions.map((extension) => (
        <li
          key={extension.id}
          className={colorMode ? "bg-black sm:w-96 sm:h-96 w-96 h-96 rounded-xl shadow-md text-white font-mono p-8" : "bg-white w-96 h-90 rounded-xl shadow-md text-black font-mono p-8 sm:h-96 w-96"}>
          <img
            src={extension.logo}
            alt={extension.name}
            className="h-10 mb-4"
          />

          <h2 className="text-2xl font-bold mb-2">
            {extension.name}
          </h2>

          <p className="text-lg opacity-80">
            {extension.description}
          </p>

          <div className="flex justify-between items-center mt-6">
            <button
              className={colorMode ? "border border-white w-24 h-10 rounded-4xl text-sm cursor-pointer" : "border border-pink-600 w-24 h-10 rounded-4xl text-sm cursor-pointer"}
              onClick={() => removeContainer(extension.id)}
            >
              Remove
            </button>

            <button
              onClick={() => toggleExtension(extension.id)}
              className={`w-14 h-7 cursor-pointer rounded-full relative transition ${
                extension.isActive ? "bg-green-500" : "bg-gray-500 cursor-pointer"
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${
                  extension.isActive ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default MainContent;
