// src/assets/components/CardNoticia.jsx
import "./CardNoticia.css";

function CardNoticia({ imagem, alt, categoria, titulo, resumo }) {
  return (
    <article className="news-card">
      <a href="#" className="news-card__link">
        <figure className="news-card__figure">
          <div className="news-card__image-wrapper">
            <img
              src={imagem}
              alt={alt || titulo}
              className="news-card__image"
            />
          </div>

          <figcaption className="news-card__caption">
            <span className="news-card__tag">{categoria}</span>

            <div className="news-card__text">
              <h3 className="news-card__title">{titulo}</h3>
              <p className="news-card__resume">{resumo}</p>

              <button className="news-card__button">Leia agora</button>
            </div>
          </figcaption>
        </figure>
      </a>
    </article>
  );
}

export default CardNoticia;
