import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Camera, 
  Save, 
  Edit, 
  X, 
  MapPin, 
  Calendar,
  Shield,
  Bell,
  Settings,
  LogOut
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import api from "../api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    city: "",
    bio: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);
    setForm({
      name: userData?.name || "",
      email: userData?.email || "",
      city: userData?.city || "",
      bio: userData?.bio || ""
    });
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [".jpeg", ".jpg", ".png", ".gif"] },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      setProfileImage(acceptedFiles[0]);
      toast.success("Profile image uploaded successfully!");
    }
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      let avatarUrl = user?.avatarUrl;

      // If image selected, upload to backend/cloud
      if (profileImage) {
        const formData = new FormData();
        formData.append("avatar", profileImage);

        const uploadRes = await api.post("/api/users/profile/avatar", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        avatarUrl = uploadRes.data.user?.avatarUrl;
      }

      // Update profile in backend
      const updateRes = await api.put("/api/users/profile", {
        ...form,
        avatarUrl,
      });

      const updatedUser = updateRes.data;
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsEditing(false);
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      city: user?.city || "",
      bio: user?.bio || ""
    });
    setProfileImage(null);
    setIsEditing(false);
  };

  const stats = [
    { label: "Items Posted", value: "12", icon: User },
    { label: "Items Found", value: "8", icon: Shield },
    { label: "Days Active", value: "45", icon: Calendar },
    { label: "Rating", value: "4.8", icon: Bell }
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
            <h1 className="text-3xl font-bold gradient-text">Profile</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Manage your account settings and preferences
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {!isEditing ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className="glass-button"
              >
                <Edit className="mr-2" size={20} />
                Edit Profile
              </motion.button>
            ) : (
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <X size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  disabled={isLoading}
                  className="glass-button disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  ) : (
                    <Save className="mr-2" size={20} />
                  )}
                  Save Changes
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="glass-card p-6">
            {/* Profile Image */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500 p-1">
                  <img
                    src={
                      profileImage
                        ? URL.createObjectURL(profileImage)
                        : user?.avatarUrl ||
                          `https://ui-avatars.com/api/?name=${user?.name}&size=128&background=0ea5e9&color=fff`
                    }
                    alt={user?.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                {isEditing && (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    {...getRootProps()}
                    className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center cursor-pointer shadow-lg"
                  >
                    <input {...getInputProps()} />
                    <Camera className="text-white" size={20} />
                  </motion.div>
                )}
              </div>
              
              <h2 className="text-2xl font-bold mt-4">{user?.name}</h2>
              <p className="text-slate-600 dark:text-slate-400">{user?.email}</p>
              
              {user?.city && (
                <div className="flex items-center justify-center mt-2 text-sm text-slate-500">
                  <MapPin size={16} className="mr-1" />
                  {user.city}
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50"
                  >
                    <Icon className="mx-auto mb-2 text-primary-500" size={20} />
                    <div className="text-lg font-bold">{stat.value}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center">
                  <Settings className="mr-3 text-slate-500" size={20} />
                  <span>Settings</span>
                </div>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center">
                  <Bell className="mr-3 text-slate-500" size={20} />
                  <span>Notifications</span>
                </div>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600">
                <div className="flex items-center">
                  <LogOut className="mr-3" size={20} />
                  <span>Logout</span>
                </div>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Profile Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6">Profile Information</h3>
            
            <div className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className="glass-input w-full"
                    placeholder="Enter your full name"
                  />
                ) : (
                  <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                    {user?.name || "Not provided"}
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="glass-input w-full"
                    placeholder="Enter your email"
                  />
                ) : (
                  <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                    {user?.email}
                  </div>
                )}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  City
                </label>
                {isEditing ? (
                  <input
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    className="glass-input w-full"
                    placeholder="Enter your city"
                  />
                ) : (
                  <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                    {user?.city || "Not provided"}
                  </div>
                )}
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    rows={4}
                    className="glass-input w-full resize-none"
                    placeholder="Tell us about yourself..."
                  />
                ) : (
                  <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                    {user?.bio || "No bio provided"}
                  </div>
                )}
              </div>

              {/* Member Since */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Member Since
                </label>
                <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Unknown"}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 mt-6"
          >
            <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <Shield className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="font-medium">Item found successfully</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">iPhone 13 - 2 days ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                  <User className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="font-medium">New item posted</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Lost keys - 1 week ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                  <Bell className="text-purple-600" size={20} />
                </div>
                <div>
                  <p className="font-medium">Profile updated</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">2 weeks ago</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
