  // server/routes/items.js
  const router = require("express").Router();
  const Item = require("../models/Item");
  const auth = require("../middleware/auth");
  const cloudinary = require("cloudinary").v2;
  const multer = require("multer");

  // Configure Cloudinary
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });

  // Configure multer for memory storage
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
        cb(null, true);
      } else {
        cb(new Error("Only image files are allowed!"), false);
      }
    }
  });

  // List/search items (MUST BE FIRST - before any :id routes)
  router.get("/", async (req, res) => {
    try {
      const { 
        status, 
        category, 
        q, 
        near, 
        radiusKm, 
        page = 1, 
        limit = 20,
        sortBy = "createdAt",
        sortOrder = "desc"
      } = req.query;

      const filter = {};
      if (status) filter.status = status;
      if (category) filter.category = category;
      if (q) filter.$text = { $search: q };

      let geo = null;
      if (near) {
        const [latStr, lngStr] = near.split(",");
        const lat = parseFloat(latStr);
        const lng = parseFloat(lngStr);
        const radius = parseFloat(radiusKm || "10");

        if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
          geo = {
            location: {
              $near: {
                $geometry: { type: "Point", coordinates: [lng, lat] },
                $maxDistance: Math.round(radius * 1000),
              },
            },
          };
        }
      }

      const query = geo ? { ...filter, ...geo } : filter;
      const sort = { [sortBy]: sortOrder === "desc" ? -1 : 1 };

      const items = await Item.find(query)
        .sort(sort)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .populate("postedBy", "name avatarUrl");

      const total = await Item.countDocuments(query);

      res.json({
        items,
        totalPages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  // Get items by user (specific route before generic :id)
  router.get("/by-user/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { page = 1, limit = 10, status } = req.query;

      const filter = { postedBy: userId };
      if (status) filter.status = status;

      const items = await Item.find(filter)
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .populate("postedBy", "name avatarUrl");

      const total = await Item.countDocuments(filter);

      res.json({
        items,
        totalPages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        total
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  // ✅ Get posts of the logged-in user
  router.get("/myposts", auth, async (req, res) => {
    try {
      const { page = 1, limit = 10, status } = req.query;

      const filter = { postedBy: req.user._id };
      if (status) filter.status = status;

      const items = await Item.find(filter)
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .populate("postedBy", "name avatarUrl");

      const total = await Item.countDocuments(filter);

      res.json({
        items,
        totalPages: Math.ceil(total / limit),
        currentPage: parseInt(page),
        total
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  // Get nearby items (specific route before generic :id)
  router.get("/location/nearby", async (req, res) => {
    try {
      const { lat, lng } = req.query;
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lng);

      if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
        return res.status(400).json({ error: "Invalid coordinates" });
      }

      const items = await Item.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .populate("postedBy", "name avatarUrl");

      res.json(items);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  // Upload images for item
  router.post("/:itemId/images", auth, upload.array("images", 5), async (req, res) => {
    try {
      const { itemId } = req.params;

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ error: "No images provided" });
      }

      const item = await Item.findById(itemId);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }

      if (item.postedBy.toString() !== req.user._id) {
        return res.status(403).json({ error: "Not authorized" });
      }

      const uploadPromises = req.files.map(async (file) => {
        const b64 = Buffer.from(file.buffer).toString("base64");
        const dataURI = `data:${file.mimetype};base64,${b64}`;

        const result = await cloudinary.uploader.upload(dataURI, {
          folder: "lostfound/items",
          transformation: [
            { width: 800, height: 600, crop: "limit" },
            { quality: "auto" }
          ]
        });

        return result.secure_url;
      });

      const uploadedUrls = await Promise.all(uploadPromises);
      item.imageUrls = [...item.imageUrls, ...uploadedUrls];
      await item.save();

      res.json({ 
        message: "Images uploaded successfully",
        imageUrls: item.imageUrls 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to upload images" });
    }
  });

  // Create item (lost or found)
  router.post("/", auth, async (req, res) => {
    try {
      const { title, description, category, status, imageUrls, location, city } = req.body;

      if (!title || !category || !status) {
        return res.status(400).json({ error: "title, category, status required" });
      }

      let loc = undefined;
      if (location) {
        if (location.type === "Point" && Array.isArray(location.coordinates)) {
          loc = location;
        } else if (location.lat != null && location.lng != null) {
          loc = { type: "Point", coordinates: [location.lng, location.lat] };
        }
      }

      const item = await Item.create({
        title,
        description,
        category,
        status,
        imageUrls: imageUrls || [],
        location: loc,
        city,
        postedBy: req.user._id,
      });

      await item.populate("postedBy", "name avatarUrl");
      res.status(201).json(item);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  // Single item (generic :id route - MUST BE LAST)
  router.get("/:id", async (req, res) => {
    try {
      const item = await Item.findById(req.params.id).populate(
        "postedBy",
        "name avatarUrl rating"
      );

      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }

      res.json(item);
    } catch (err) {
      console.error(err);
      res.status(400).json({ error: "Invalid id" });
    }
  });

  // ✅ FIXED: Update item
  router.put("/:id", auth, async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, category, status, city, location } = req.body;

      const item = await Item.findById(id);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }

      if (item.postedBy.toString() !== req.user._id) {
        return res.status(403).json({ error: "Not authorized" });
      }

      // Only update provided fields
      const updateFields = {};
      if (title !== undefined) updateFields.title = title;
      if (description !== undefined) updateFields.description = description;
      if (category !== undefined) updateFields.category = category;
      if (status !== undefined) updateFields.status = status;
      if (city !== undefined) updateFields.city = city;

      // Handle location
      if (location) {
        if (location.type === "Point" && Array.isArray(location.coordinates)) {
          updateFields.location = location;
        } else if (location.lat != null && location.lng != null) {
          updateFields.location = { type: "Point", coordinates: [location.lng, location.lat] };
        }
      }

      const updatedItem = await Item.findByIdAndUpdate(
        id,
        { $set: updateFields },
        { new: true, runValidators: true }
      ).populate("postedBy", "name avatarUrl");

      res.json(updatedItem);
    } catch (err) {
      console.error("Error updating item:", err);
      res.status(400).json({ error: err.message || "Failed to update item" });
    }
  });

  // Delete item
  router.delete("/:id", auth, async (req, res) => {
    try {
      const { id } = req.params;

      const item = await Item.findById(id);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }

      if (item.postedBy.toString() !== req.user._id) {
        return res.status(403).json({ error: "Not authorized" });
      }

      await Item.findByIdAndDelete(id);
      res.json({ message: "Item deleted successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  module.exports = router;
