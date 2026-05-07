import user from "../Images/user.png";
import { useSelector } from "react-redux";

const User = () => {
  const currentUser = useSelector((state) => state.users?.user || {});
  const email = currentUser?.email;
  const name = currentUser?.name;

  return (
    <div>
      <img src={user} className="userImage" alt="User" />
      <h3>{name}</h3>
      <h5>{email}</h5>
    </div>
  );
};

export default User;
