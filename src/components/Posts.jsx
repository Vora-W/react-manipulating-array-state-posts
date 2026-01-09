import { useState } from "react";
import postdata from "../raw-data/post-data";

function Posts() {
  const [posts, setPosts] = useState(postdata);

  const incrementLike = (id) => {
    setPosts(() => {
      const newPost = [...posts];
      newPost.map((post) => {
        if (post.id === id) {
          post.likes++;
        }
      });
      return newPost;
    });
  };

  const decrementLike = (id) => {
    setPosts(() => {
      const newPost = [...posts];
      newPost.map((post) => {
        if (post.id === id) {
          post.likes--;
        }
      });
      return newPost;
    });
  };
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {postdata.map((post) => {
          return (
            <div className="post-item" key={post.id}>
              <div className="post-header">
                <h2>
                  {post.title} #{post.id}
                </h2>
                <div className="post-social-media-stats">
                  <span className="stats-topic">Likes: </span>
                  <span className="post-likes">{post.likes}</span>
                </div>
              </div>
              <p className="post-content">{post.content}</p>
              <div className="post-actions">
                <button
                  className="like-button"
                  onClick={() => incrementLike(post.id)}
                >
                  Like
                </button>
                <button
                  className="dislike-button"
                  onClick={() => decrementLike(post.id)}
                >
                  Dislike
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Posts;
