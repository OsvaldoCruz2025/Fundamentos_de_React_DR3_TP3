import "./Footer.css";

function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="site-footer" id="contato">
      <div className="footer-top">
        <div className="footer-column">
          <h4>Home</h4>
          <ul>
            <li>
              <a href="#home">Loja SPFC</a>
            </li>
            <li>
              <a href="#ingressos">Comprar ingressos</a>
            </li>
            <li>
              <a href="#socio-torcedor">Seja Sócio Torcedor</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Acompanhe o Tricolor</h4>
          <ul>
            <li>
              <a href="#noticias">Notícias</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Institucional</h4>
          <ul>
            <li>
              <a href="#">Sobre o São Paulo</a>
            </li>
            <li>
              <a href="#">Presidência</a>
            </li>
            <li>
              <a href="#">Diretoria</a>
            </li>
            <li>
              <a href="#">Conselho</a>
            </li>
            <li>
              <a href="#">Estatuto e Regimento</a>
            </li>
            <li>
              <a href="#">Ouvidoria</a>
            </li>
            <li>
              <a href="#">Transparência</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Estrutura</h4>
          <ul>
            <li>
              <a href="#">Morumbi</a>
            </li>
            <li>
              <a href="#">SuperCT</a>
            </li>
            <li>
              <a href="#">CFA</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>História</h4>
          <ul>
            <li>
              <a href="#">Almanaque</a>
            </li>
            <li>
              <a href="#">Biblioteca</a>
            </li>
            <li>
              <a href="#">Calendário</a>
            </li>
            <li>
              <a href="#">Conquistas</a>
            </li>
            <li>
              <a href="#">Enciclopédia</a>
            </li>
            <li>
              <a href="#">Fichário</a>
            </li>
            <li>
              <a href="#">Símbolos</a>
            </li>
            <li>
              <a href="#">Memorial</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © {anoAtual} - Todos os direitos reservados.</p>
        <p>Osvaldo Cruz.</p>
      </div>
    </footer>
  );
}

export default Footer;
