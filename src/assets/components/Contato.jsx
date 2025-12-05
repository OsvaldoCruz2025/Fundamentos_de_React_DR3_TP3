import "./Contato.css";

function Contato() {
  return (
    <section className="contato" id="contato">
      <div className="container">
        <div className="contato-header">
          <span className="contato-label">Contato</span>
          <h2 className="contato-titulo">Entre em contato</h2>
        </div>

        <form className="contato-form" onSubmit={(e) => e.preventDefault()}>
          <div className="contato-col-esquerda">
            <div className="contato-campo">
              <label htmlFor="nome">Nome:</label>
              <input id="nome" type="text" placeholder="Seu nome" required />
            </div>

            <div className="contato-campo">
              <label htmlFor="email">E-mail:</label>
              <input
                id="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                required
              />
            </div>

            <div className="contato-campo">
              <label htmlFor="telefone">Telefone:</label>
              <input id="telefone" type="tel" placeholder="(11) 99999-9999" />
            </div>
          </div>

          <div className="contato-col-direita">
            <div className="contato-campo">
              <label htmlFor="mensagem">Mensagem:</label>
              <textarea
                id="mensagem"
                placeholder="Digite aqui a sua mensagem"
                rows={10}
              />
            </div>
          </div>

          <div className="contato-actions">
            <button type="submit" className="contato-botao">
              Enviar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contato;
