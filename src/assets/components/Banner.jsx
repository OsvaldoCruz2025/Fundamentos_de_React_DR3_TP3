import "./Banner.css";

function Banner() {
  return (
    <div className="banner">
      <div className="banner__item banner__item--principal">
        <div className="banner__imagem-fake" />
        <div className="banner__texto">
          <h2>Destaque principal</h2>
          <p>
            Aqui você pode colocar o texto do banner principal, chamando a
            atenção do usuário.
          </p>
        </div>
      </div>

      <div className="banner__item banner__item--secundario">
        <h3>Destaque secundário</h3>
        <p>
          Mais um destaque importante do seu site, pode ser outra notícia ou
          campanha.
        </p>
      </div>
    </div>
  );
}

export default Banner;
