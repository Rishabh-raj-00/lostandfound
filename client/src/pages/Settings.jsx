// client/src/pages/Settings.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Tab } from "@headlessui/react";
import { Edit, Trash, Lock } from "lucide-react";

export default function Settings() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Lost Wallet", date: "2025-09-10" },
    { id: 2, title: "Found iPhone", date: "2025-09-15" },
  ]);

  return (
    <div className="min-h-screen py-8">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6"
      >
        Settings
      </motion.h1>

      {/* Tabs Section */}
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
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between p-4 mb-3 rounded-lg bg-slate-50 dark:bg-slate-700/50"
              >
                <div>
                  <p className="font-medium">{post.title}</p>
                  <p className="text-sm text-slate-500">{post.date}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">
                    <Edit size={18} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-red-200 dark:hover:bg-red-800">
                    <Trash size={18} />
                  </button>
                </div>
              </div>
            ))}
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
            <p className="text-slate-600 dark:text-slate-400">
              Show all comments here...
            </p>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}
