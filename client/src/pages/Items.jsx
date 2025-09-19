import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MapPin, Eye } from "lucide-react";
import api from "../api";
import Filters from "../components/Filters";
import ItemCard from "../components/ItemCard";
import toast from "react-hot-toast";

export default function Items() {
  const [items, setItems] = useState([]); // array of items
  const [filteredItems, setFilteredItems] = useState([]);
  const [filters, setFilters] = useState({
    status: "",
    category: "",
    city: "",
    search: ""
  });
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: 1,
    total: 0,
    hasNext: false,
    hasPrev: false
  });

  useEffect(() => {
    fetchItems();
  }, [filters]);

  useEffect(() => {
    applyFilters();
  }, [items, filters]);

  const fetchItems = async () => {
    try {
      setIsLoading(true);
      const query = new URLSearchParams(filters).toString();
      const res = await api.get(`/api/items?${query}`);

      // Ensure items is always an array
      const fetchedItems = Array.isArray(res.data.items) ? res.data.items : [];
      setItems(fetchedItems);

      // store pagination info if needed
      setPagination({
        totalPages: res.data.totalPages || 1,
        currentPage: res.data.currentPage || 1,
        total: res.data.total || fetchedItems.length,
        hasNext: res.data.hasNext || false,
        hasPrev: res.data.hasPrev || false
      });

    } catch (err) {
      toast.error("Failed to load items");
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    if (!Array.isArray(items)) return setFilteredItems([]);
    
    let filtered = [...items];

    if (filters.search) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.description?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.status) {
      filtered = filtered.filter(item => item.status === filters.status);
    }

    if (filters.category) {
      filtered = filtered.filter(item => item.category === filters.category);
    }

    if (filters.city) {
      filtered = filtered.filter(item =>
        item.city?.toLowerCase().includes(filters.city.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Lost & Found Items</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Browse through lost and found items in your community
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Eye size={20} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="glass-card p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search items..."
                value={filters.search}
                onChange={(e) => handleFilterChange({ ...filters, search: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              <Filter size={20} />
            </motion.button>
          </div>
          
          <Filters filters={filters} setFilters={handleFilterChange} />
        </div>
      </motion.div>

      {/* Results Count */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <p className="text-slate-600 dark:text-slate-400">
            Showing {filteredItems.length} of {items.length} items
          </p>
          <div className="flex items-center space-x-2 text-sm text-slate-500">
            <MapPin size={16} />
            <span>Location-based results</span>
          </div>
        </div>
      </motion.div>

      {/* Items Grid/List */}
      {filteredItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center py-12"
        >
          <div className="glass-card p-8 max-w-md mx-auto">
            <Search className="mx-auto mb-4 text-slate-400" size={48} />
            <h3 className="text-lg font-semibold mb-2">No items found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Try adjusting your search criteria or filters
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilters({ status: "", category: "", city: "", search: "" })}
              className="glass-button"
            >
              Clear Filters
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
          }
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ItemCard item={item} viewMode={viewMode} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Load More Button */}
      {filteredItems.length > 0 && pagination.hasNext && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setFilters({ ...filters, page: pagination.currentPage + 1 });
            }}
            className="glass-button"
          >
            Load More Items
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
