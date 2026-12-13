import Header from "./components/Header";
import BirdArticle from "./components/BirdArticle";
import Footer from "./components/Footer";
import { birdsData } from "./data/birdsData";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <>
      <Header
        birds={birdsData}
        darkMode={false}
        onToggleTheme={() => alert("Przełączanie motywu w innym commit")}
      />

      <main>
        <h1>Subiektywnie najciekawsze ptaki na świecie</h1>

        {birdsData.map((bird) => (
          <BirdArticle key={bird.id} bird={bird} />
        ))}
      </main>
       <BackToTop />


      <Footer />
     
    </>
  );
}