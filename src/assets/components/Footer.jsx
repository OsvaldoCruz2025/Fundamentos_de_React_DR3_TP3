import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer" id="contato">
      {/* Aqui você pode colar o código do rodapé do seu site estático */}
      <p>© {new Date().getFullYear()} - Meu Portal de Notícias</p>
      <p>Todos os direitos reservados.</p>
    </footer>
  );
}

export default Footer;
