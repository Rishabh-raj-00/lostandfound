// client/src/pages/Settings.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Tab } from "@headlessui/react";
import { Edit, Trash, Lock } from "lucide-react";
import api from "../api";

export default function Settings() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [loadingComments, setLoadingComments] = useState(true);

  const [editingPost, setEditingPost] = useState(null);
  const [deletingPost, setDeletingPost] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get("/api/items/myposts");
        setPosts(res.data.items || []);
      } catch (err) {
        console.error("Error fetching posts:", err);
      } finally {
        setLoadingPosts(false);
      }
    };
    fetchPosts();
  }, []);

  // Fetch comments
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get("/api/comments/mycomments");
        setComments(res.data.comments || []);
      } catch (err) {
        console.error("Error fetching comments:", err);
      } finally {
        setLoadingComments(false);
      }
    };
    fetchComments();
  }, []);

  // Handle delete
  const handleDelete = async () => {
    if (!deletingPost) return;
    try {
      await api.delete(`/api/items/${deletingPost._id}`);
      setPosts((prev) => prev.filter((p) => p._id !== deletingPost._id));
      setShowDeleteModal(false);
      setDeletingPost(null);
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };

  // Handle edit
  const handleEditSave = async (updatedPost, newImages) => {
    try {
      // ✅ Always include required fields, fallback to previous
      const payload = {
        title: updatedPost.title || editingPost.title,
        description: updatedPost.description || editingPost.description,
        category: updatedPost.category || editingPost.category,
        status: updatedPost.status || editingPost.status,
        city: updatedPost.city || editingPost.city,
      };
  
      // Update item fields
      const res = await api.put(`/api/items/${updatedPost._id}`, payload);
  
      // If new images uploaded, call /items/:id/images
      if (newImages.length > 0) {
        const formData = new FormData();
        newImages.forEach((file) => formData.append("images", file));
        await api.post(`/api/items/${updatedPost._id}/images`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
  
      // Refresh list
      setPosts((prev) =>
        prev.map((p) => (p._id === updatedPost._id ? res.data : p))
      );
      setShowEditModal(false);
      setEditingPost(null);
    } catch (err) {
      console.error("Error updating post:", err.response?.data || err);
    }
  };
  

  return (
    <div className="min-h-screen py-8">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6"
      >
        Settings
      </motion.h1>

      <Tab.Group>
        <Tab.List className="flex space-x-4 border-b border-slate-200 dark:border-slate-700">
          <Tab className="px-4 py-2 focus:outline-none ui-selected:border-b-2 ui-selected:border-primary-500">
            My Posts
          </Tab>
          <Tab className="px-4 py-2 focus:outline-none ui-selected:border-b-2 ui-selected:border-primary-500">
            Security
          </Tab>
          <Tab className="px-4 py-2 focus:outline-none ui-selected:border-b-2 ui-selected:border-primary-500">
            Comments
          </Tab>
        </Tab.List>

        <Tab.Panels className="mt-6">
          {/* My Posts */}
          <Tab.Panel>
            <h2 className="text-xl font-semibold mb-4">Your Posts</h2>
            {loadingPosts ? (
              <p>Loading posts...</p>
            ) : posts.length === 0 ? (
              <p className="text-slate-500">No posts yet.</p>
            ) : (
              posts.map((post) => (
                <div
                  key={post._id}
                  className="flex items-center justify-between p-4 mb-3 rounded-lg bg-slate-50 dark:bg-slate-700/50"
                >
                  <div>
                    <p className="font-medium">{post.title}</p>
                    <p className="text-sm text-slate-500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
                      onClick={() => {
                        setEditingPost(post);
                        setShowEditModal(true);
                      }}
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      className="p-2 rounded-lg hover:bg-red-200 dark:hover:bg-red-800"
                      onClick={() => {
                        setDeletingPost(post);
                        setShowDeleteModal(true);
                      }}
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </Tab.Panel>

          {/* Security */}
          <Tab.Panel>
            <h2 className="text-xl font-semibold mb-4">Security</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Current Password</label>
                <input
                  type="password"
                  className="glass-input w-full"
                  placeholder="Enter current password"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">New Password</label>
                <input
                  type="password"
                  className="glass-input w-full"
                  placeholder="Enter new password"
                />
              </div>
              <button className="glass-button mt-4 flex items-center">
                <Lock className="mr-2" size={18} /> Update Password
              </button>
            </form>
          </Tab.Panel>

          {/* Comments */}
          <Tab.Panel>
            <h2 className="text-xl font-semibold mb-4">Your Comments</h2>
            {loadingComments ? (
              <p>Loading comments...</p>
            ) : comments.length === 0 ? (
              <p className="text-slate-500">No comments yet.</p>
            ) : (
              <ul className="space-y-3">
                {comments.map((comment) => (
                  <li
                    key={comment._id}
                    className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50"
                  >
                    <p className="text-sm">{comment.text}</p>
                    <p className="text-xs text-slate-500">
                      On post: {comment.item?.title || "Deleted Post"}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>

      {/* Edit Post Modal */}
      {showEditModal && editingPost && (
        <EditPostModal
          post={editingPost}
          onClose={() => setShowEditModal(false)}
          onSave={handleEditSave}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && deletingPost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Confirm Deletion</h3>
            <p>Are you sure you want to delete "{deletingPost.title}"?</p>
            <div className="flex justify-end space-x-2 mt-4">
              <button
                className="px-4 py-2 rounded bg-gray-300 dark:bg-slate-600"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-red-500 text-white"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ----------------------
   Edit Post Modal
----------------------- */
function EditPostModal({ post, onClose, onSave }) {
  const [form, setForm] = useState({ ...post });
  const [newImages, setNewImages] = useState([]);

  const handleFileChange = (e) => {
    setNewImages([...e.target.files]);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // ✅ prevent page reload
    onSave(form, newImages); // ✅ call parent save
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto relative">
        <h3 className="text-lg font-semibold mb-4">Edit Post</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="glass-input w-full"
            placeholder="Title"
            required
          />

          {/* Description */}
          <textarea
            value={form.description || ""}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="glass-input w-full"
            placeholder="Description"
            required
          />

          {/* Category */}
          <select
  value={form.category || ""}
  onChange={(e) => setForm({ ...form, category: e.target.value })}
  className="glass-input w-full"
  required
>
  <option value="">Select Category</option>
  <option value="Electronics">Electronics</option>
  <option value="Documents">Documents</option>
  <option value="Keys">Keys</option>
  <option value="Wallet">Wallet</option>
  <option value="Clothing">Clothing</option>
  <option value="Bags">Bags</option>
  <option value="Jewelry">Jewelry</option>
  <option value="Others">Others</option>
</select>


          {/* Status */}
          <select
            value={form.status || ""}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="glass-input w-full"
            required
          >
            <option value="">Select Status</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>

          {/* City */}
          <input
            type="text"
            value={form.city || ""}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="glass-input w-full"
            placeholder="City"
            required
          />

          {/* Existing Images */}
          {form.imageUrls?.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Current Images</p>
              <div className="flex flex-wrap gap-2">
                {form.imageUrls.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt="preview"
                    className="w-20 h-20 object-cover rounded"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Upload New Images */}
          <div>
            <label className="block text-sm mb-2">Upload New Images</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
            />
            {newImages.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {newImages.map((file, i) => (
                  <img
                    key={i}
                    src={URL.createObjectURL(file)}
                    alt="preview"
                    className="w-20 h-20 object-cover rounded"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 mt-4">
            <button
              type="button"
              className="px-4 py-2 rounded bg-gray-300 dark:bg-slate-600"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-primary-500 text-white hover:bg-primary-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
