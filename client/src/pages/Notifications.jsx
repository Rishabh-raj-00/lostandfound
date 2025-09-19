import { motion } from "framer-motion";
import { Bell, MessageCircle, AlertTriangle } from "lucide-react";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bell, MessageCircle, AlertTriangle } from "lucide-react";
import api from "../api";

function getUserIdFromToken() {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id || payload._id || payload.userId || payload.sub || null;
  } catch {
    return null;
  }
}

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNotifications() {
      setLoading(true);
      const notifList = [];
      try {
        // 1. Fetch unread messages
        const unreadRes = await api.get("/chat/unread");
        if (unreadRes.data && unreadRes.data.count > 0) {
          notifList.push({
            id: `msg-${Date.now()}`,
            type: "message",
            message: `You have ${unreadRes.data.count} unread message(s).`,
          });
        }

        // 2. Fetch user's items
        const userId = getUserIdFromToken();
        if (userId) {
          const itemsRes = await api.get(`/items/by-user/${userId}`);
          const items = itemsRes.data.items || [];

          // 3. For each item, fetch comments
          for (const item of items) {
            try {
              const commentsRes = await api.get(`/comments/${item._id}`);
              const comments = commentsRes.data || [];
              // Only notify about comments not by the user
              comments.forEach((c) => {
                if (c.userId && c.userId._id !== userId) {
                  notifList.push({
                    id: `cmt-${c._id}`,
                    type: "alert",
                    message: `New comment on your post "${item.title}": ${c.text}`,
                  });
                }
              });
            } catch (e) {
              // Ignore errors for individual items
            }
          }
        }
      } catch (err) {
        notifList.push({
          id: "err-1",
          type: "info",
          message: "Failed to load notifications.",
        });
      }
      setNotifications(notifList);
      setLoading(false);
    }
    fetchNotifications();
  }, []);

  return (
    <div className="min-h-screen py-8">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold gradient-text mb-6"
      >
        Notifications
      </motion.h1>

      <div className="space-y-4">
        {loading ? (
          <div className="glass-card p-6 text-center">Loading...</div>
        ) : notifications.length === 0 ? (
          <div className="glass-card p-6 text-center">
            <Bell className="mx-auto mb-2 text-slate-400" size={28} />
            <p className="text-slate-600 dark:text-slate-400">No notifications yet</p>
          </div>
        ) : (
          notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-4 flex items-center space-x-4"
            >
              {n.type === "info" && <Bell className="text-blue-500" size={20} />}
              {n.type === "message" && <MessageCircle className="text-green-500" size={20} />}
              {n.type === "alert" && <AlertTriangle className="text-red-500" size={20} />}
              <p className="text-slate-700 dark:text-slate-300">{n.message}</p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

