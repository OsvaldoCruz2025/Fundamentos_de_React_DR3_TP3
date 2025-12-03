// src/assets/components/Parceiros.jsx
import "./Parceiros.css";

// importa as logos dos parceiros
import aiwa from "../img/parceiros/aiwa.png";
import cocaCola from "../img/parceiros/coca-cola.png";
import conexti from "../img/parceiros/conexti.png";
import maestria from "../img/parceiros/maestria.png";
import ostengroup from "../img/parceiros/ostengroup.png";
import socios from "../img/parceiros/socios-site-2.png";
import zDelivery from "../img/parceiros/ze-delivery-2.png";

function Parceiros() {
  const listaParceiros = [
    { nome: "Aiwa", logo: aiwa },
    { nome: "Coca-Cola", logo: cocaCola },
    { nome: "Conexti", logo: conexti },
    { nome: "Maestria", logo: maestria },
    { nome: "Ostengroup", logo: ostengroup },
    { nome: "Sócios.com", logo: socios },
    { nome: "Zé Delivery", logo: zDelivery },
  ];

  return (
    <div className="parceiros-grid">
      {listaParceiros.map((parceiro) => (
        <article className="parceiro-card" key={parceiro.nome}>
          <div className="parceiro-card__logo-wrapper">
            <img
              src={parceiro.logo}
              alt={`Logo do parceiro ${parceiro.nome}`}
              className="parceiro-card__logo"
            />
          </div>
          <p className="parceiro-card__nome">{parceiro.nome}</p>
        </article>
      ))}
    </div>
  );
}

export default Parceiros;
