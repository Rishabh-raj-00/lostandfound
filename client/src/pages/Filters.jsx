export default function Filters({ setFilters }) {
  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div>
      <select name="status" onChange={handleChange}>
        <option value="">All</option>
        <option value="lost">Lost</option>
        <option value="found">Found</option>
      </select>
      <select name="category" onChange={handleChange}>
        <option value="">All</option>
        <option value="phone">Phone</option>
        <option value="keys">Keys</option>
        <option value="bag">Bag</option>
      </select>
      <input name="city" placeholder="City" onChange={handleChange} />
    </div>
  );
}
