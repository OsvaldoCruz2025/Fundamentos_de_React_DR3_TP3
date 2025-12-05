
import "./App.css";
import Header from "./assets/components/Header.jsx";
import Banner from "./assets/components/Banner.jsx";
import CardNoticia from "./assets/components/CardNoticia.jsx";
import Parceiros from "./assets/components/Parceiros.jsx";
import Footer from "./assets/components/Footer.jsx";
import Contato from "./assets/components/Contato.jsx";

import imgFutebolFeminino from "./assets/img/futebolfeminino.jpg";
import imgelenco from "./assets/img/elenco.jpg";
import imgfutebolmasculino from "./assets/img/futebolmasculino.jpg";
import imgsub20 from "./assets/img/sub20.jpg";

function App() {
  return (
    <>
      <Header />

      <main className="container">
        {/* Banner com 2 itens */}
        <section className="row" id="home">
          <Banner />
        </section>

        {/* Notícias */}
        <section className="row" id="noticias">
          <h2 className="secao-titulo">Últimas notícias</h2>

          <div className="grid-noticias">
            <CardNoticia
              imagem={imgFutebolFeminino}
              alt="Time feminino do São Paulo comemorando"
              categoria="Futebol feminino"
              titulo="São Paulo  classifica às semifinais do Paulistão Feminino"
              resumo="O São Paulo recebeu a Ferroviária neste domingo (16) e empatou em 1 a 1, no CFA de Cotia, pela 14ª e última rodada."
            />

            <CardNoticia
              imagem={imgelenco}
              alt="São Paulo encara o Internacional na vila belmiro"
              categoria="Campeonato Brasileiro"
              titulo="Elenco se reapresenta e dá inicio aos trabalhos para duelo com o Internacional"
              resumo="A equipe é superada por Bauru e encerra sua participação nos playoffs da competição após uma série emocionante."
            />

            <CardNoticia
              imagem={imgfutebolmasculino}
              alt="Tricolor entra na reta final"
              categoria="Futebol masculino"
              titulo="Tricolor entra na reta final de preparação para o clássico"
              resumo="Com cinco importantes retornos, o Tricolor finalizou a preparação para o duelo com o Internacional que será disputado nesta quarta-feira (3), às 20h, na Vila Belmiro - Brasileiro - 2025."
            />

            <CardNoticia
              imagem={imgsub20}
              alt="Sub-20 encara o Atlético-MG"
              categoria="SUB-20"
              titulo="Sub-20 encara o Atlético-MG por lugar na final da Copa do Brasil"
              resumo=" São Paulo enfrenta o Atlético-MG nesta quinta-feira (4), pelo jogo de volta da semifinal da Copa do Brasil Sub-20."
            />
          </div>
        </section>

        {/* Parceiros */}
        <section className="row" id="parceiros">
          <h2 className="secao-titulo">Nossos parceiros</h2>
          <Parceiros />
        </section>

        {/* Contato */}
        <section className="contato-section" id="contato">
          <span className="contato-label">CONTATO</span>
          <h2 className="contato-titulo">ENTRE EM CONTATO</h2>

          <form className="contato-form">
            <div className="contato-inputs">
              <label>
                Nome:
                <input type="text" placeholder="Seu nome" />
              </label>

              <label>
                E-mail:
                <input type="email" placeholder="seuemail@exemplo.com" />
              </label>

              <label>
                Telefone:
                <input type="text" placeholder="(11) 99999-9999" />
              </label>
            </div>

            <label className="contato-mensagem">
              Mensagem:
              <textarea placeholder="Digite aqui a sua mensagem"></textarea>
            </label>

            <button type="submit" className="contato-btn">
              ENVIAR
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
