import "./App.css";
import { Button, Card, Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Header } from "./Header";
import { blog } from "./Data/Blog";
import btnModule from "./Button.module.css";
import { useState } from "react";
import { questions } from "./Data/faqQuestions";
function App() {
  let headerInfo = {
    email: "nisha@gmail.com",
    phone: 76187678,
  };

  let template = "";
  let [pshow, setpShow] = useState(true);
  let [passwordShow, setPasswordShow] = useState(false);
  let [modalStatus, setmodalStatus] = useState(false);

  let [showAns, setShowAns] = useState(questions[0].id)
  return (
    <div className="main">
      <Header headerInfo={headerInfo}>i am header part</Header>
      <Button
        variant="link"
        className="mb-4 text-center mx-auto"
        onClick={() => setmodalStatus(!modalStatus)}
      >
        Enquiry Now
      </Button>
      <div className={`modalOverley ${modalStatus ? "modalShow" : " "}`}></div>
      <div className={`modalDiv ${modalStatus ? "showModalDiv" : " "}`}>
        <h3>Enquiry Now</h3>
      </div>

      

      <div className="text-center my-4">
        <input
          type={passwordShow ? "text" : "password"}
          className="p-1 rounded"
        />{" "}
        <Button
          variant="warning"
          onClick={() => setPasswordShow(!passwordShow)}
        >
          {passwordShow ? "Hide" : "Show"}
        </Button>{" "}
        <br />
      </div>
      {template}
      <Container className="my-4">
        <Row>
          <Col className="col-12 text-center py-4">
            <h1 className={btnModule.sucess}>Our Courses</h1>
          </Col>

          <Button
            variant="primary"
            onClick={() => setpShow(!pshow)}
            className="mb-4"
          >
            {pshow ? "Hide" : "show"}
          </Button>
          {pshow ? (
            blog.map((v, i) => {
              return <ProductItem pitems={v} key={i} />;
            })
          ) : (
            <h1 className={btnModule.danger}>Nothing is here</h1>
          )}
        </Row>
      </Container>



      <div>
        <h1 className="text-center">Help & FAQ</h1>

        <div className="faqOUter">
          {questions.map((faq, i) => {
            return (
              <div className="faqItems" key={i}>
                <h2 onClick={()=>setShowAns(faq.id)}>{faq.question}</h2>
                <p className={showAns == faq.id ? 'activeAns':''}>
                 {faq.answer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;

function ProductItem({ pitems }) {
  let [count, setCount] = useState(1);

  let displayData = () => {
    setCount(count + 1);
  };

  let addData = (a, b) => {
    alert(`the added value is ${a + b}`);
  };
  return (
    <div className="col-lg-3 mb-4">
      <Card>
        <Card.Body>
          <Card.Title>{pitems.title}</Card.Title>
          <Card.Text>{pitems.body}</Card.Text>
          <Button
            variant="danger"
            className="mx-2"
            onClick={() => addData(2, 4)}
          >
            Add Data {count}
          </Button>
          <Button variant="primary" onClick={displayData}>
            Go somewhere
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}
