import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Profile = () => {
  const user = useSelector((state) => state.users?.user || {});
  const email = user?.email;
  const name = user?.name;

  const navigate = useNavigate();

  useEffect(() => {
    if (!email) {
      navigate("/login", { replace: true });
    }
  }, [email, navigate]);

  return (
    <div>
      <h1>Profile</h1>
      <h3>{name}</h3>
      <h5>{email}</h5>
    </div>
  );
};

export default Profile;
