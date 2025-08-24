// server/routes/items.js
const router = require("express").Router();
const Item = require("../models/Item");
const auth = require("../middleware/auth");
// Create item (lost or found)
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, category, status, imageUrls, location, city } =
      req.body;
    if (!title || !category || !status)
      return res
        .status(400)
        .json({ error: "title, category, status required" });
      let loc = undefined;
      // Accept either GeoJSON or lat/lng object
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
      res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
// List/search items
router.get("/", async (req, res) => {
  try {
    const { status, category, q, near, radiusKm } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };
    let geo = null;
    if (near) {
      const [latStr, lngStr] = near.split(",");
      const lat = parseFloat(latStr);
      const lng = parseFloat(lngStr);
      const radius = parseFloat(radiusKm || "10"); // default 10km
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
    const items = await Item.find(query)
      .sort({ createdAt: -1 })
      .limit(100)
      .populate("postedBy", "name avatarUrl");
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
// Single item
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate(
    "postedBy",
    "name avatarUrl"
    );
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Invalid id" });
  }
});
module.exports = router;
