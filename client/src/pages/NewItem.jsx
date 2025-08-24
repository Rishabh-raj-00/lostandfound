import { useState } from "react";

export default function NewItem() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    status: "lost",
    city: "",
    imageUrl: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": token
      },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data._id) {
      alert("Item created!");
    } else {
      alert(data.msg || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" onChange={handleChange} />
      <textarea name="description" placeholder="Description" onChange={handleChange} />
      <select name="category" onChange={handleChange}>
        <option value="phone">Phone</option>
        <option value="keys">Keys</option>
        <option value="bag">Bag</option>
      </select>
      <select name="status" onChange={handleChange}>
        <option value="lost">Lost</option>
        <option value="found">Found</option>
      </select>
      <input name="city" placeholder="City" onChange={handleChange} />
      <input name="imageUrl" placeholder="Image URL" onChange={handleChange} />
      <button type="submit">Post</button>
    </form>
  );
}
