import "./Parceiros.css";

function Parceiros() {
  const parceiros = [
    { nome: "Parceiro A" },
    { nome: "Parceiro B" },
    { nome: "Parceiro C" },
    { nome: "Parceiro D" },
  ];

  return (
    <div className="parceiros">
      {parceiros.map((p, index) => (
        <div className="parceiros__item" key={index}>
          {/* Se quiser, troque por logo <img /> usando seus arquivos de assets */}
          <div className="parceiros__logo-fake" />
          <span>{p.nome}</span>
        </div>
      ))}
    </div>
  );
}

export default Parceiros;
