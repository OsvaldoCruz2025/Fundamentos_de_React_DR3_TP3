// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vitejs.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import "./App.css";
import Header from "./assets/components/Header.jsx";
import Menu from "./assets/components/Menu.jsx";
import Banner from "./assets/components/Banner.jsx";
import CardNoticia from "./assets/components/CardNoticia.jsx";
import Parceiros from "./assets/components/Parceiros.jsx";
import Footer from "./assets/components/Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <Menu />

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
              titulo="Notícia 1"
              descricao="Descrição resumida da notícia 1."
              data="01/01/2025"
            />
            <CardNoticia
              titulo="Notícia 2"
              descricao="Descrição resumida da notícia 2."
              data="02/01/2025"
            />
            <CardNoticia
              titulo="Notícia 3"
              descricao="Descrição resumida da notícia 3."
              data="03/01/2025"
            />
            <CardNoticia
              titulo="Notícia 4"
              descricao="Descrição resumida da notícia 4."
              data="04/01/2025"
            />
          </div>
        </section>

        {/* Parceiros */}
        <section className="row" id="parceiros">
          <h2 className="secao-titulo">Nossos parceiros</h2>
          <Parceiros />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
