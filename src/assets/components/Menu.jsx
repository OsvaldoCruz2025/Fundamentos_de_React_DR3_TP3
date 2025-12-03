import { useState } from "react";
import "./Menu.css";

function Menu() {
  const [aberto, setAberto] = useState(false);

  const toggleMenu = () => {
    setAberto(!aberto);
  };

  return (
    <nav className="menu">
      <div className="menu__logo">
        {/* Se quiser usar imagem, troque pelo <img src={...} /> */}
        <span>LOGO</span>
      </div>

      <button
        className={`menu__hamburger ${aberto ? "is-open" : ""}`}
        onClick={toggleMenu}
        aria-label="Abrir ou fechar o menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className={`menu__links ${aberto ? "menu__links--aberto" : ""}`}>
        <li>
          <a href="#home" onClick={() => setAberto(false)}>
            Início
          </a>
        </li>
        <li>
          <a href="#noticias" onClick={() => setAberto(false)}>
            Notícias
          </a>
        </li>
        <li>
          <a href="#parceiros" onClick={() => setAberto(false)}>
            Parceiros
          </a>
        </li>
        <li>
          <a href="#contato" onClick={() => setAberto(false)}>
            Contato
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Menu;
