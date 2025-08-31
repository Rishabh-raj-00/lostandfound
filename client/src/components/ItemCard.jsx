import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Calendar, User, Eye, MessageCircle, Share2 } from "lucide-react";

export default function ItemCard({ item, viewMode = "grid" }) {
  const getStatusColor = (status) => {
    return status === 'lost' 
      ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      : 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Electronics': '📱',
      'Documents': '📄',
      'Keys': '🔑',
      'Wallet': '👛',
      'Clothing': '👕',
      'Bags': '👜',
      'Jewelry': '💍',
      'Others': '📦'
    };
    return icons[category] || '📦';
  };

  if (viewMode === "list") {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="premium-card group"
      >
        <div className="flex items-center space-x-4">
          {/* Item Image */}
          <div className="w-20 h-20 rounded-lg overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
            {item.imageUrls && item.imageUrls.length > 0 ? (
              <img
                src={item.imageUrls[0]}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-2xl">{getCategoryIcon(item.category)}</span>
            )}
          </div>

          {/* Item Details */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-lg group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">
                  {item.description || "No description provided"}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                {item.status.toUpperCase()}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-slate-500">
                <div className="flex items-center space-x-1">
                  <MapPin size={14} />
                  <span>{item.city || "Unknown location"}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar size={14} />
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User size={14} />
                  <span>{item.postedBy?.name || "Anonymous"}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <Share2 size={16} />
                </motion.button>
                <Link
                  to={`/items/${item._id}`}
                  className="glass-button text-sm px-4 py-2"
                >
                  <Eye className="mr-1" size={16} />
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className="premium-card group"
    >
      {/* Item Image */}
      <div className="relative mb-4">
        <div className="w-full h-48 rounded-lg overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
          {item.imageUrls && item.imageUrls.length > 0 ? (
            <img
              src={item.imageUrls[0]}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <span className="text-6xl">{getCategoryIcon(item.category)}</span>
          )}
        </div>
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
            {item.status.toUpperCase()}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
            {item.category}
          </span>
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 bg-white/90 dark:bg-slate-800/90 rounded-full flex items-center justify-center shadow-lg"
            >
              <Share2 size={14} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 bg-white/90 dark:bg-slate-800/90 rounded-full flex items-center justify-center shadow-lg"
            >
              <MessageCircle size={14} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Item Details */}
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-lg group-hover:text-primary-600 transition-colors line-clamp-1">
            {item.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mt-1">
            {item.description || "No description provided"}
          </p>
        </div>

        {/* Location and Date */}
        <div className="flex items-center justify-between text-sm text-slate-500">
          <div className="flex items-center space-x-1">
            <MapPin size={14} />
            <span className="truncate">{item.city || "Unknown location"}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar size={14} />
            <span>{new Date(item.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Posted By */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
              <span className="text-xs text-white font-medium">
                {item.postedBy?.name?.charAt(0) || "A"}
              </span>
            </div>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {item.postedBy?.name || "Anonymous"}
            </span>
          </div>

          <Link
            to={`/items/${item._id}`}
            className="text-primary-600 hover:text-primary-500 text-sm font-medium flex items-center"
          >
            View Details
            <Eye className="ml-1" size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
