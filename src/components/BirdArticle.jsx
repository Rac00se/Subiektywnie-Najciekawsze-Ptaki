//import Gallery from "./Gallery";
//komentarz wyrzej bo trzeba uzupelnic galerie bo krzyczy
export default function BirdArticle({ bird }) {
  return (
    <article id={bird.id}>
      <h2>{bird.title}</h2>

      {/* <Gallery images={bird.images} /> */}
      <p>[Tu w następnym commit pojawi się galeria zdjęć]</p>

      <section className="description">
        <h3>Opis</h3>
        <p>{bird.description}</p>
      </section>

      <section className="trivia">
        <h3>Ciekawostki</h3>
        <ul>
          {bird.trivia.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="more_info">
        <h4>
          <a href={bird.wikiUrl} target="_blank" rel="noopener noreferrer">
            Więcej informacji
          </a>
        </h4>
      </section>
    </article>
  );
}