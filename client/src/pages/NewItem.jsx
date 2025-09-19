// client/src/pages/NewItem.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Upload, 
  X, 
  MapPin, 
  Camera, 
  Plus, 
  ArrowLeft,
  Save
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import api from "../api";
import toast from "react-hot-toast";

export default function NewItem() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Electronics",
    status: "lost",
    city: "",
    location: {
      lat: "",
      lng: ""
    }
  });
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif']
    },
    maxFiles: 5,
    onDrop: (acceptedFiles) => {
      const newImages = acceptedFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      }));
      setImages([...images, ...newImages]);
      toast.success(`${acceptedFiles.length} image(s) uploaded!`);
    }
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLocationChange = (e) => {
    setForm({ 
      ...form, 
      location: { ...form.location, [e.target.name]: e.target.value } 
    });
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // 1. Create the item first (without images)
      const itemData = {
        ...form,
        imageUrls: [],
      };
      // Convert location to GeoJSON if lat/lng provided
      if (form.location.lat && form.location.lng) {
        itemData.location = {
          type: "Point",
          coordinates: [
            Number(form.location.lng),
            Number(form.location.lat)
          ]
        };
      }
      const res = await api.post("/api/items", itemData);
      const item = res.data;
      let imageUrls = [];
      // 2. If images, upload them to backend/cloud
      if (images.length > 0) {
        const formData = new FormData();
        images.forEach(img => formData.append("images", img.file));
        const uploadRes = await api.post(`/api/items/${item._id}/images`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        imageUrls = uploadRes.data.imageUrls;
      }
      // 3. Optionally update the item with imageUrls (if backend doesn't auto-update)
      // Not needed if /images endpoint already updates item
      toast.success("Item posted successfully!");
      navigate("/items");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to create item");
    } finally {
      setIsLoading(false);
    }
  };
  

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
    <div className="min-h-screen py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Report Lost/Found Item</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Help others find their lost items or report items you've found
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/items")}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Items</span>
          </motion.button>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          {/* Basic Information */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold mb-6">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Item Title *
                </label>
                <input
                  name="title"
                  type="text"
                  required
                  value={form.title}
                  onChange={handleChange}
                  className="glass-input w-full"
                  placeholder="e.g., iPhone 13, Car Keys, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="glass-input w-full"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Description
              </label>
              <textarea
                name="description"
                rows={4}
                value={form.description}
                onChange={handleChange}
                className="glass-input w-full resize-none"
                placeholder="Provide detailed description of the item..."
              />
            </div>
          </div>

          {/* Status and Location */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold mb-6">Status & Location</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Status *
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="lost"
                      checked={form.status === "lost"}
                      onChange={handleChange}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm">Lost</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="found"
                      checked={form.status === "found"}
                      onChange={handleChange}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm">Found</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  City *
                </label>
                <input
                  name="city"
                  type="text"
                  required
                  value={form.city}
                  onChange={handleChange}
                  className="glass-input w-full"
                  placeholder="Enter city name"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Location Coordinates (Optional)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="lat"
                  type="number"
                  step="any"
                  value={form.location.lat}
                  onChange={handleLocationChange}
                  className="glass-input"
                  placeholder="Latitude"
                />
                <input
                  name="lng"
                  type="number"
                  step="any"
                  value={form.location.lng}
                  onChange={handleLocationChange}
                  className="glass-input"
                  placeholder="Longitude"
                />
              </div>
              <button
    type="button"
    onClick={() => {
      if (!navigator.geolocation) {
        toast.error("Geolocation is not supported by your browser");
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setForm({
            ...form,
            location: { lat: latitude.toFixed(6), lng: longitude.toFixed(6) },
          });
          toast.success("Current location fetched!");
        },
        (err) => {
          toast.error("Failed to fetch location: " + err.message);
        }
      );
    }}
    className="mt-3 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
  >
    Use Current Location
  </button>
              <p className="text-xs text-slate-500 mt-2">
                You can get coordinates from Google Maps by right-clicking on a location
              </p>
            </div>
          </div>

          {/* Images */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold mb-6">Images</h2>
            
            {/* Image Upload Area */}
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                  : "border-slate-300 dark:border-slate-600 hover:border-primary-500"
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="mx-auto mb-4 text-slate-400" size={48} />
              {isDragActive ? (
                <p className="text-primary-600">Drop the images here...</p>
              ) : (
                <div>
                  <p className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Upload Images
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">
                    Drag & drop images here, or click to select files
                  </p>
                  <p className="text-xs text-slate-400 mt-2">
                    Maximum 5 images, JPG, PNG, GIF up to 5MB each
                  </p>
                </div>
              )}
            </div>

            {/* Image Preview */}
            {images.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                  Uploaded Images ({images.length}/5)
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative group"
                    >
                      <img
                        src={image.preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/items")}
              className="px-6 py-3 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isLoading}
              className="glass-button disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Posting Item...
                </div>
              ) : (
                <>
                  <Save className="mr-2" size={20} />
                  Post Item
                </>
              )}
            </motion.button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
