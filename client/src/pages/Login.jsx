
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";

import Syntrex from "../assets/Syntrex.png";


import { useVerificaLogin } from "../hooks/useUsuarios";


import { useForm } from "react-hook-form";


import { useState } from "react";


import { useNavigate } from "react-router-dom"

const Login = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();


  const [alertaClasse, setAlertaClasse] = useState("d-none")

  
  const { verificaLogin } = useVerificaLogin()
  

  const navigate = useNavigate()

  
  const onSubmit = (data) => {
    console.log("Dados enviados:", data);

 
    const resposta = verificaLogin(data)


    if(resposta === "Login efetuado com sucesso"){
        alert(resposta)
        navigate("/home")
    }
 
    else{
      setAlertaClasse("my-3 w-75 mx-auto")
    }
  };


  const onError = (errors) => {
    console.log("Erros:", errors);
  };

  return (
    <div>
      <Container className="justify-content-center align-content-center min-vh-100">
       
        <Row>
      
          <Col>
    
            <img src={Syntrex} alt="Logo da Syntrex" style={{ width: "600px" }} />
          </Col>
          
          <Col className="d-flex flex-column">
            <Form 
              style={{ width: "75%", margin: "auto", textAlign: "center" }}
            
              onSubmit={handleSubmit(onSubmit,onError)}>

            
              <FloatingLabel
                controlId="inputEmail"
                label="Email"
                className="mb-5"
              >
                <Form.Control 
                 type="email"
                 {...register("email", {
                    required: "O email é obrigatório",
                    pattern: {
                      value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
                      message: "Email inválido"
                    },
                    validate : (value) =>  value.includes("@") || "Email deve possuir um @"
                 })} />
                 {errors.email && (<p className="error">{errors.email.message}</p>) }
              </FloatingLabel>
      

            
              <FloatingLabel
                controlId="inputSenha"
                label="Senha"
                className="mb-5"
              >
                <Form.Control 
                  type="password"
                  {...register("senha", {
                    required: "A senha é obrigatória"
                  })} />
                 {errors.senha && (<p className="error">{errors.senha.message}</p>) }
              </FloatingLabel>
           

           
               <Button
                variant="primary"
                type="submit"
                className="mb-5"
                size="lg"
                style={{ backgroundColor: "#28a745", borderColor: "#28a745" }} 
                
              >
                Login
              </Button>

              
              <Alert variant="danger" className={alertaClasse}>
                Usuário ou senha inválidos
              </Alert>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
