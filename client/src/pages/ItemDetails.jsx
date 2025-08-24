import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      const res = await fetch(`http://localhost:5000/api/items/${id}`);
      setItem(await res.json());
    };
    const fetchComments = async () => {
      const res = await fetch(`http://localhost:5000/api/comments/${id}`);
      setComments(await res.json());
    };
    fetchItem();
    fetchComments();
  }, [id]);

  const handleComment = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:5000/api/comments/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": token
      },
      body: JSON.stringify({ text })
    });
    const newComment = await res.json();
    setComments((prev) => [...prev, newComment]);
    setText("");
  };

  if (!item) return <div>Loading...</div>;

  return (
    <div>
      <h2>{item.title}</h2>
      <p>{item.description}</p>
      {item.imageUrl && <img src={item.imageUrl} alt={item.title} width="200" />}
      <h3>Comments</h3>
      <ul>
        {comments.map((c) => (
          <li key={c._id}>{c.text}</li>
        ))}
      </ul>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment..." />
      <button onClick={handleComment}>Post</button>
    </div>
  );
}
