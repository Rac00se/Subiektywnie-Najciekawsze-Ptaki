import { useState, useEffect } from "react";
import Header from "./components/Header";
import BirdArticle from "./components/BirdArticle";
import Quiz from "./components/Quiz";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import { birdsData } from "./data/birdsData";
import { quizQuestions } from "./data/quizData";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <>
      <Header
        birds={birdsData}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
      />

      <main>
        <h1>Subiektywnie najciekawsze ptaki na świecie</h1>

        {birdsData.map((bird) => (
          <BirdArticle key={bird.id} bird={bird} />
        ))}

        <Quiz questions={quizQuestions} />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}