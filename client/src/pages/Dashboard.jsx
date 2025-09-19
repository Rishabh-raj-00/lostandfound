import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Search, 
  Plus, 
  MessageCircle, 
  MapPin, 
  Calendar,
  TrendingUp,
  Eye,
  Heart,
  Share2,
  Settings,
  Bell
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalItems: 0,
    foundItems: 0,
    lostItems: 0,
    comments: 0
  });
  const [recentItems, setRecentItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      setUser(userData);

      // Fetch user's items
      const itemsRes = await api.get("/api/items");
      const userItems = itemsRes.data.filter(item => item.postedBy._id === userData._id);
      
      // Fetch comments count for user's items
      let commentsCount = 0;
      for (const item of userItems) {
        try {
          const commentsRes = await api.get(`/api/comments/item/${item._id}`);
          commentsCount += commentsRes.data.length;
        } catch {}
      }
      setStats({
        totalItems: userItems.length,
        foundItems: userItems.filter(item => item.status === "found").length,
        lostItems: userItems.filter(item => item.status === "lost").length,
        comments: commentsCount
      });

      setRecentItems(userItems.slice(0, 5));
    } catch (err) {
      toast.error("Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Items",
      value: stats.totalItems,
      icon: Search,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Found Items",
      value: stats.foundItems,
      icon: Eye,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Lost Items",
      value: stats.lostItems,
      icon: MapPin,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-500/10"
    },
    {
      title: "Comments",
      value: stats.comments,
      icon: MessageCircle,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-500/10"
    }
  ];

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
            <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Welcome back, {user?.name}! Here's what's happening with your items.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Bell size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Settings size={20} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="premium-card group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/items/new">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                  <Plus className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Report Item</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Add a new lost or found item</p>
                </div>
              </div>
            </motion.div>
          </Link>

          <Link to="/items">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl flex items-center justify-center">
                  <Search className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Browse Items</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Search for lost or found items</p>
                </div>
              </div>
            </motion.div>
          </Link>

          <Link to="/chat">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <MessageCircle className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Chat</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Connect with other users</p>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </motion.div>

      {/* Recent Items */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent Items</h2>
          <Link to="/items" className="text-primary-600 hover:text-primary-500 font-medium">
            View All
          </Link>
        </div>
        
        {recentItems.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-slate-400" size={24} />
            </div>
            <h3 className="font-semibold mb-2">No items yet</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Start by reporting your first lost or found item
            </p>
            <Link to="/items/new" className="glass-button">
              <Plus className="mr-2" size={20} />
              Report Item
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentItems.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="premium-card group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.status === 'lost' 
                      ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                      : 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                  }`}>
                    {item.status.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-500">{item.category}</span>
                </div>
                
                <h3 className="font-semibold mb-2 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                  {item.description || "No description provided"}
                </p>
                
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center space-x-1">
                    <MapPin size={14} />
                    <span>{item.city || "Unknown location"}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <Link 
                  to={`/items/${item._id}`}
                  className="mt-4 inline-flex items-center text-primary-600 hover:text-primary-500 text-sm font-medium"
                >
                  View Details
                  <TrendingUp className="ml-1" size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
