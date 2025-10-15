
import { Outlet, Navigate } from "react-router-dom"

// Importação dos componentes do bootstrap
import Container from "react-bootstrap/Container"


import Syntrex from "../assets/Syntrex.png";

const RotasProtegidas = () => {
  
  const estaLogado = true
 
  if(!estaLogado){
    return <Navigate to="/login"/>
  }

  return (
    <div className="App d-flex">
  
     <div className="position-fixed top-0 start-0 min-vh-100 bg-white">
        <h1 style={{ color: "blue" }}>Home</h1>
     </div>
 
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