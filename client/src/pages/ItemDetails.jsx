// client/src/pages/ItemDetails.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  User, 
  MessageCircle, 
  Share2, 
  Heart,
  Send,
  Phone,
  Mail,
  Flag
} from "lucide-react";
import api from "../api";
import toast from "react-hot-toast";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isCommenting, setIsCommenting] = useState(false);
  const [error, setError] = useState("");
  const [user] = useState(JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError("");
      const [itemRes, commentsRes] = await Promise.all([
        api.get(`/api/items/${id}`),
        api.get(`/api/comments/${id}`)
      ]);
      setItem(itemRes.data);
      setComments(commentsRes.data);
    } catch (err) {
      setError("Failed to load item details. Please try again later.");
      toast.error("Failed to load item details");
    } finally {
      setIsLoading(false);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to comment");
      return;
    }
    
    setIsCommenting(true);
    try {
      const res = await api.post(`/api/comments/${id}`, { text: newComment });
      setComments([...comments, res.data]);
      setNewComment("");
      toast.success("Comment added successfully!");
    } catch (err) {
      toast.error("Failed to add comment");
    } finally {
      setIsCommenting(false);
    }
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-red-600">{error}</h2>
          <button
            onClick={fetchData}
            className="glass-button"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Item not found</h2>
          <button
            onClick={() => navigate("/items")}
            className="glass-button"
          >
            Back to Items
          </button>
        </div>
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
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/items")}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Items</span>
          </motion.button>
          
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Heart size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Share2 size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <Flag size={20} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Item Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="glass-card p-6">
              <div className="w-full h-96 rounded-lg overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                {item.imageUrls && item.imageUrls.length > 0 ? (
                  <img
                    src={item.imageUrls[0]}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-8xl">{getCategoryIcon(item.category)}</span>
                )}
              </div>
              
              {/* Image Gallery */}
              {item.imageUrls && item.imageUrls.length > 1 && (
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {item.imageUrls.slice(1).map((url, index) => (
                    <div key={index} className="w-full h-20 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-700">
                      <img
                        src={url}
                        alt={`${item.title} ${index + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Item Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Basic Info */}
            <div className="glass-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{item.title}</h1>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                      {item.status.toUpperCase()}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {item.description || "No description provided"}
              </p>

              {/* Location and Date */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                  <MapPin size={20} />
                  <span>{item.city || "Unknown location"}</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                  <Calendar size={20} />
                  <span>Posted on {new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Posted By */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Posted By</h3>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                  <span className="text-white font-bold">
                    {item.postedBy?.name?.charAt(0) || "A"}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{item.postedBy?.name || "Anonymous"}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Member since {item.postedBy?.createdAt ? new Date(item.postedBy.createdAt).toLocaleDateString() : "Unknown"}
                  </p>
                </div>
              </div>
              
              {user && user._id !== item.postedBy?._id && (
                <div className="flex items-center space-x-3 mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    <MessageCircle size={16} />
                    <span>Message</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Phone size={16} />
                    <span>Call</span>
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Comments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Comments ({comments.length})</h2>
            </div>

            {/* Add Comment */}
            {user ? (
              <form onSubmit={addComment} className="mb-6">
                <div className="flex space-x-3">
                  <div className="flex-1">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                      rows={3}
                      className="glass-input w-full resize-none"
                      required
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isCommenting || !newComment.trim()}
                    className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isCommenting ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    ) : (
                      <Send size={20} />
                    )}
                  </motion.button>
                </div>
              </form>
            ) : (
              <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg text-center">
                <p className="text-slate-600 dark:text-slate-400">
                  Please <button onClick={() => navigate("/login")} className="text-primary-600 hover:underline">login</button> to add a comment
                </p>
              </div>
            )}

            {/* Comments List */}
            <div className="space-y-4">
              {comments.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="mx-auto mb-4 text-slate-400" size={48} />
                  <p className="text-slate-600 dark:text-slate-400">No comments yet. Be the first to comment!</p>
                </div>
              ) : (
                comments.map((comment) => (
                  <motion.div
                    key={comment._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">
                        {comment.userId?.name?.charAt(0) || "A"}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {comment.userId?.name || "Anonymous"}
                        </span>
                        <span className="text-xs text-slate-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">{comment.text}</p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
