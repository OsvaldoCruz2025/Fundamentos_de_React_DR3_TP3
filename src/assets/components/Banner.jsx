import "./Banner.css";

import femininoImg from "../img/saopaulo-feminino.jpg";
import basqueteImg from "../img/basquete.jpg";
import masculinoImg from "../img/sao-paulo-masculino.webp";
import voleiImg from "../img/volei.webp";

function Banner() {
  return (
    <div className="news">
      {/* LINHA 1: FEMININO + BASQUETE */}
      <div className="news__row">
        {/* FUTEBOL FEMININO */}
        <div className="news__item">
          <div className="news__header">
            <h2 className="news__title">Futebol feminino</h2>
            <a href="#" className="news__link">
              Veja todas as notícias
            </a>
          </div>

          <a href="#" className="news__banner">
            <figure className="news__figure">
              <img
                className="news__image"
                src={femininoImg}
                alt="São Paulo feminino comemorando"
              />
              <figcaption className="news__caption">
                <span className="news__tag">Futebol feminino</span>
                <div>
                  <h3>
                    São Paulo empata com Ferroviária e se classifica às
                    semifinais do Paulistão Feminino
                  </h3>
                  <p>
                    O São Paulo recebeu a Ferroviária neste domingo (16) e
                    empatou em 1 a 1, no CFA de Cotia, pela 14ª e última rodada
                    da primeira fase do Paulistão Feminino.
                  </p>
                </div>
              </figcaption>
            </figure>
          </a>
        </div>

        {/* BASQUETE */}
        <div className="news__item">
          <div className="news__header">
            <h2 className="news__title">Basquete</h2>
            <a href="#" className="news__link">
              Veja todas as notícias
            </a>
          </div>

          <a href="#" className="news__banner">
            <figure className="news__figure">
              <img
                className="news__image"
                src={basqueteImg}
                alt="Time de basquete do São Paulo"
              />
              <figcaption className="news__caption">
                <span className="news__tag">Basquete</span>
                <div>
                  <h3>
                    Temporada 24/25 se encerra para o Basquete Tricolor após
                    derrota para o Bauru
                  </h3>
                  <p>
                    A equipe é superada por Bauru e encerra sua participação nos
                    playoffs da competição.
                  </p>
                </div>
              </figcaption>
            </figure>
          </a>
        </div>
      </div>

      {/* LINHA 2: MASCULINO + VÔLEI */}
      <div className="news__row">
        {/* FUTEBOL MASCULINO */}
        <div className="news__item">
          <div className="news__header">
            <h2 className="news__title">Futebol masculino</h2>
            <a href="#" className="news__link">
              Veja todas as notícias
            </a>
          </div>

          <a href="#" className="news__banner">
            <figure className="news__figure">
              <img
                className="news__image"
                src={masculinoImg}
                alt="Jogadores do São Paulo masculino"
              />
              <figcaption className="news__caption">
                <span className="news__tag">Institucional</span>
                <div>
                  <h3>
                    Tricolor entra na reta final de preparação para o clássico
                    com o Corinthians
                  </h3>
                  <p>
                    Equipe se prepara para o confronto decisivo em Mogi das
                    Cruzes contra o rival Corinthians.
                  </p>
                </div>
              </figcaption>
            </figure>
          </a>
        </div>

        {/* VÔLEI */}
        <div className="news__item">
          <div className="news__header">
            <h2 className="news__title">Vôlei</h2>
            <a href="#" className="news__link">
              Veja todas as notícias
            </a>
          </div>

          <a href="#" className="news__banner">
            <figure className="news__figure">
              <img
                className="news__image"
                src={voleiImg}
                alt="Equipe de vôlei do São Paulo comemorando"
              />
              <figcaption className="news__caption">
                <span className="news__tag">Vôlei</span>
                <div>
                  <h3>
                    São Paulo/Barueri vence o Osasco e leva o título paulista
                  </h3>
                  <p>
                    Time conquista mais um troféu em noite emocionante no
                    ginásio, com virada histórica sobre o Osasco.
                  </p>
                </div>
              </figcaption>
            </figure>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Banner;
