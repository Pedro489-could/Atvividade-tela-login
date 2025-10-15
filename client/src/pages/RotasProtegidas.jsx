// Importação do navigate pra transitar entre páginas
// Importando o outlet, do REA
import { Outlet, Navigate } from "react-router-dom"

// Importação dos componentes do bootstrap
import Container from "react-bootstrap/Container"


import Syntrex from "../assets/Syntrex.png";

const RotasProtegidas = () => {
  // Variável para saber se está logado ou não
  const estaLogado = true
  // Se não tiver, joga pra tela de login
  if(!estaLogado){
    return <Navigate to="/login"/>
  }

  return (
    <div className="App d-flex">
     {/* Barra de navegação fixa na lateral */}
     <div className="position-fixed top-0 start-0 min-vh-100 bg-white">
        <h1 style={{ color: "blue" }}>Home</h1>
     </div>
     {/* Conteúdo principal, dependendo de qual rota está */}
     <div className="d-flex flex-column min-vh-100 flex-grow-1 p-2 justify-content-center"
          style={{marginLeft:"350px"}}>
        <Container fluid>
          <img src={Syntrex} alt="Logo da Syntrex" style={{ width: "600px" }} />
        </Container>
      </div> 
    </div>
  )
}

export default RotasProtegidas