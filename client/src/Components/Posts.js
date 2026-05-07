import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { getPosts, likePost } from "../Features/PostSlice";
import { Table } from "reactstrap";
import moment from "moment";
import { FaThumbsUp } from "react-icons/fa6";

const Posts = () => {
  const posts = useSelector((state) => state.posts?.posts || []);
  const userId = useSelector((state) => state.users?.user?._id);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  const handleLikePost = (postId) => {
    if (!userId) {
      navigate("/login", { replace: true });
      return;
    }

    const postData = {
      postId: postId,
      userId: userId,
    };

    dispatch(likePost(postData));
  };

  return (
    <div className="postsContainer">
      <Table className="table table-striped">
        <thead></thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post?._id}>
              <td>{post?.email}</td>
              <td>
                <p>{post?.createdAt ? moment(post.createdAt).fromNow() : ""}</p>
                {post?.postMsg}
                <p className="likes">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLikePost(post?._id);
                    }}
                  >
                    <FaThumbsUp />
                  </a>
                  ({post?.likes?.count || 0})
                </p>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Posts;
