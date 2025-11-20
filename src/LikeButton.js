import React, { useState } from "react";

function LikeButton({ postTitle, author }) {
  const [liked, setLiked] = useState(false); // Like state
  const [comment, setComment] = useState(""); // Input field value
  const [comments, setComments] = useState([]); // List of comments

  // Toggle like
  const handleLike = () => {
    setLiked(!liked);
  };

  // Handle input change
  const handleChange = (e) => {
    setComment(e.target.value);
  };

  // Handle comment submit,
  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim() === "") return;
    setComments([...comments, comment]);
    setComment("");
  };

  // Delete a comment
  const handleDelete = (index) => {
    setComments(comments.filter((_, i) => i !== index));
  };

  // Inline CSS styles
  const styles = {
    container: {
      textAlign: "center",
      marginTop: "40px",
      fontFamily: "Arial, sans-serif",
    },
    postCard: {
      background: "#f4f4f4",
      padding: "20px",
      borderRadius: "10px",
      width: "400px",
      margin: "0 auto",
    },
    likeButton: {
      backgroundColor: liked ? "crimson" : "lightgray",
      color: "white",
      padding: "10px 20px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
    commentInput: {
      padding: "8px",
      width: "250px",
      borderRadius: "6px",
      border: "1px solid #ccc",
    },
    commentButton: {
      padding: "8px 12px",
      marginLeft: "8px",
      border: "none",
      borderRadius: "6px",
      backgroundColor: "#2563eb",
      color: "white",
      cursor: "pointer",
    },
    listItem: {
      background: "#fff",
      border: "1px solid #ddd",
      margin: "8px auto",
      padding: "10px",
      borderRadius: "6px",
      width: "300px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    deleteButton: {
      backgroundColor: "#ef4444",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      padding: "4px 8px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.postCard}>
        {/* Props used here */}
        <h2>{postTitle}</h2>
        <p>
          <i>By {author}</i>
        </p>

        {/* Conditional rendering */}
        <h3>{liked ? "You liked this!" : "Do you like this post?"}</h3>

        {/* Like button */}
        <button onClick={handleLike} style={styles.likeButton}>
          {liked ? "Unlike ❤️" : "Like 🤍"}
        </button>

        {/* Comment form */}
        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <input
            type="text"
            value={comment}
            onChange={handleChange}
            placeholder="Add a comment"
            style={styles.commentInput}
          />
          <button type="submit" style={styles.commentButton}>
            Add
          </button>
        </form>
        

        {/* Render comments (list + keys) */}
        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          {comments.map((c, index) => (
            <li key={index} style={styles.listItem}>
              {c}
              <button
                onClick={() => handleDelete(index)}
                style={styles.deleteButton}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default LikeButton;
