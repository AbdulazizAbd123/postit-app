import Posts from "./Posts";
import SharePost from "./SharePost";
import User from "./User";
import { Row, Col } from "reactstrap";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Home = () => {
  const email = useSelector((state) => state.users?.user?.email);
  const navigate = useNavigate();

  useEffect(() => {
    if (!email) {
      navigate("/login", { replace: true });
    }
  }, [email, navigate]);

  return (
    <div>
      <Row>
        <Col md={3}>
          <User />
        </Col>
        <Col md={9}>
          <SharePost />
        </Col>
      </Row>

      <Row>
        <Col md={3}></Col>
        <Col md={9}>
          <Posts />
        </Col>
      </Row>
    </div>
  );
};

export default Home;
