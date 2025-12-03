import "./CardNoticia.css";

function CardNoticia({ titulo, descricao, data }) {
  return (
    <article className="card-noticia">
      <div className="card-noticia__conteudo">
        {data && <span className="card-noticia__data">{data}</span>}
        <h3 className="card-noticia__titulo">{titulo}</h3>
        <p className="card-noticia__descricao">{descricao}</p>
        <a href="#" className="card-noticia__link">
          Ler mais
        </a>
      </div>
    </article>
  );
}

export default CardNoticia;
