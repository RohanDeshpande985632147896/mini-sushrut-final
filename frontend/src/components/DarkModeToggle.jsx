import { useEffect, useState } from "react";

function DarkModeToggle() {

  const [darkMode, setDarkMode] =
    useState(false);

  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme");

    if(savedTheme === "dark"){

      document.body.classList.add(
        "dark-mode"
      );

      setDarkMode(true);

    }

  }, []);

  const toggleTheme = () => {

    if(darkMode){

      document.body.classList.remove(
        "dark-mode"
      );

      localStorage.setItem(
        "theme",
        "light"
      );

    }
    else{

      document.body.classList.add(
        "dark-mode"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );

    }

    setDarkMode(!darkMode);

  };

  return (

    <button
      className="btn btn-sm btn-warning ms-2"
      onClick={toggleTheme}
    >
      {darkMode ? "☀ Light" : "🌙 Dark"}
    </button>

  );

}

export default DarkModeToggle;