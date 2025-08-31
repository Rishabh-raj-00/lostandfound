import { motion } from "framer-motion";
import { Filter, X } from "lucide-react";

export default function Filters({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({
      status: "",
      category: "",
      city: "",
      search: ""
    });
  };

  const hasActiveFilters = filters.status || filters.category || filters.city || filters.search;

  const categories = [
    "Electronics",
    "Documents", 
    "Keys",
    "Wallet",
    "Clothing",
    "Bags",
    "Jewelry",
    "Others"
  ];

  return (
    <div className="space-y-4">
      {/* Active Filters */}
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex items-center space-x-2"
        >
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Active filters:</span>
          {filters.status && (
            <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 text-xs rounded-full">
              Status: {filters.status}
              <button
                onClick={() => setFilters({ ...filters, status: "" })}
                className="ml-1 hover:text-primary-900"
              >
                <X size={12} />
              </button>
            </span>
          )}
          {filters.category && (
            <span className="px-2 py-1 bg-secondary-100 dark:bg-secondary-900/20 text-secondary-700 dark:text-secondary-400 text-xs rounded-full">
              Category: {filters.category}
              <button
                onClick={() => setFilters({ ...filters, category: "" })}
                className="ml-1 hover:text-secondary-900"
              >
                <X size={12} />
              </button>
            </span>
          )}
          {filters.city && (
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs rounded-full">
              City: {filters.city}
              <button
                onClick={() => setFilters({ ...filters, city: "" })}
                className="ml-1 hover:text-green-900"
              >
                <X size={12} />
              </button>
            </span>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={clearFilters}
            className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 underline"
          >
            Clear all
          </motion.button>
        </motion.div>
      )}

      {/* Filter Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Status
          </label>
          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
            className="glass-input w-full"
          >
            <option value="">All Status</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Category
          </label>
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
            className="glass-input w-full"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* City Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            City
          </label>
          <input
            type="text"
            name="city"
            value={filters.city}
            placeholder="Enter city name"
            onChange={handleChange}
            className="glass-input w-full"
          />
        </div>
      </div>

      {/* Advanced Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-4 border-t border-slate-200 dark:border-slate-700"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Date Range
            </label>
            <div className="flex space-x-2">
              <input
                type="date"
                className="glass-input flex-1"
                placeholder="From"
              />
              <input
                type="date"
                className="glass-input flex-1"
                placeholder="To"
              />
            </div>
          </div>

          {/* Distance */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Distance (km)
            </label>
            <select className="glass-input w-full">
              <option value="">Any distance</option>
              <option value="1">Within 1 km</option>
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
              <option value="25">Within 25 km</option>
              <option value="50">Within 50 km</option>
            </select>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
