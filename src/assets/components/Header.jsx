import { useState } from "react";
import "./Header.css";
import logoSpfc from "../img/logo-spfc.png";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const alternarMenu = () => setMenuAberto((valorAtual) => !valorAtual);
  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="spfc-header">
      {/* ===== FAIXA VERMELHA ===== */}
      <div className="header--red">
        <div className="contentr">
          <div className="row links links--desktop">
            <div className="links__seja_socio">
              <a href="#" className="links__texto">
                Seja Sócio-Torcedor
              </a>
            </div>

            <div className="links__third_part">
              <ul className="social-links">
                <li className="social-links__item">
                  <a href="#">
                    <i className="fa-brands fa-instagram" />
                  </a>
                </li>
                <li className="social-links__item">
                  <a href="#">
                    <i className="fa-brands fa-x-twitter" />
                  </a>
                </li>
                <li className="social-links__item">
                  <a href="#">
                    <i className="fa-brands fa-facebook-f" />
                  </a>
                </li>
                <li className="social-links__item">
                  <a href="#">
                    <i className="fa-brands fa-youtube" />
                  </a>
                </li>
                <li className="social-links__item">
                  <a href="#">
                    <i className="fa-brands fa-tiktok" />
                  </a>
                </li>
                <li className="social-links__item">
                  <a href="#">
                    <i className="fa-solid fa-magnifying-glass" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* versão mobile da faixa vermelha */}
          <div className="row links links--mobile">
            <div className="links__third_part">
              <ul className="social-links">
                <li>
                  <a href="#">
                    <i className="fa-brands fa-instagram" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa-brands fa-x-twitter" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa-brands fa-facebook-f" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa-brands fa-youtube" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa-brands fa-tiktok" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa-solid fa-magnifying-glass" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="links__texto_group">
              <div className="links__seja_socio">
                <a href="#" className="links__texto">
                  Seja Sócio-Torcedor
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== FAIXA BRANCA (LOGO) ===== */}
      <div className="header-white">
        <div className="container header-white-inner">
          <img className="logo__image" src={logoSpfc} alt="Escudo do SPFC" />
        </div>
      </div>

      {/* ===== FAIXA PRETA (MENU + HAMBURGUER) ===== */}
      <div className="header--black">
        <div className="container">
          <div className="row row-menu">
            {/* botão hamburguer – à esquerda no mobile */}
            <button
              type="button"
              className={`menu__button ${
                menuAberto ? "menu__button--open" : ""
              }`}
              onClick={alternarMenu}
              aria-label="Abrir/fechar menu"
            >
              <span className="menu__icon" />
            </button>

            {/* menu */}
            <nav
              className={`menu ${menuAberto ? "menu--open" : "menu--close"}`}
            >
              <ul className="menu__list">
                {/* ORDEM PEDIDA */}
                <li className="menu__item">
                  <a href="#home" onClick={fecharMenu}>
                    Início
                  </a>
                </li>
                <li className="menu__item menu__item--active">
                  <a href="#" onClick={fecharMenu}>
                    Futebol
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#" onClick={fecharMenu}>
                    Ingressos
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#" onClick={fecharMenu}>
                    Sócio-Torcedor
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#" onClick={fecharMenu}>
                    Basquete
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#" onClick={fecharMenu}>
                    Olímpicos
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#" onClick={fecharMenu}>
                    SPFC Prêmios
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#" onClick={fecharMenu}>
                    Loja
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#" onClick={fecharMenu}>
                    Clube
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#noticias" onClick={fecharMenu}>
                    Notícias
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#parceiros" onClick={fecharMenu}>
                    Parceiros
                  </a>
                </li>
                <li className="menu__item">
                  <a href="#contato" onClick={fecharMenu}>
                    Contato
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
