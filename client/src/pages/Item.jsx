import { useState, useEffect } from "react";
import Filters from "./Filters";

export default function Items() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({
    status: "",
    category: "",
    city: "",
  });

  useEffect(() => {
    const fetchItems = async () => {
      const query = new URLSearchParams(filters).toString();
      const res = await fetch(`http://localhost:5000/api/items?${query}`);
      const data = await res.json();
      setItems(data);
    };
    fetchItems();
  }, [filters]);

  return (
    <div>
      <Filters setFilters={setFilters} />
      <ul>
        {items.map((i) => (
          <li key={i._id}>
            {i.title} - {i.city}
          </li>
        ))}
      </ul>
    </div>
  );
}
