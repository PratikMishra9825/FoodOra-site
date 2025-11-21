import Item from "../Models/Item.model.js";
import Shop from "../Models/shop.models.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

export const addItems = async (req, res) => {
  try {
    const { name, category, foodType, price } = req.body;
    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }
    const shop = await Shop.findOne({ owner: req.userId });
    if (!shop) {
      return res.status(400).json({ message: "Shop not found" });
    }
    const item = await Item.create({
      name,
      image,
      category,
      foodType,
      price,
      shop: shop._id,
    });

    shop.items.push(item._id); // Add the new item's ID to the shop's items array

    await shop.save(); // Save the updated shop document
    await shop.populate("owner");
    await shop.populate({
      path: "items", // // Populate the items field to include item details in the response
      options: { sort: { createdAt: -1 } }, // Sort items by createdAt in descending order
    });

    return res.status(201).json({ message: "Item added successfully", shop });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const editItem = async (req, res) => {
  try {
    const itemId = req.params.itemId;
    const { name, category, foodType, price } = req.body;
    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }
    const item = await Item.findByIdAndUpdate(
      itemId,
      {
        name,
        image,
        category,
        foodType,
        price,
      },
      { new: true }
    );
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    const shop = await Shop.findOne({ owner: req.userId }).populate({
      path: "items", //  Populate the items field
      options: { sort: { createdAt: -1 } }, // Sort items by createdAt in descending order
    });
    return res.status(200).json(shop);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getItemById = async (req, res) => {
  try {
    const itemId = req.params.itemId;
    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(400).json({ message: "item not found" });
    }
    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({ message: `get item error ${error}` });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const itemId = req.params.itemId;
    const item = await Item.findByIdAndDelete(itemId);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    const shop = await Shop.findOne({ owner: req.userId });
    shop.items = shop.items.filter((i) => i !== item._id); // Remove the item's ID from the shop's items array
    await shop.save();
    await shop.populate({
      path: "items",
      options: { sort: { createdAt: -1 } }, // Sort items by createdAt in descending order
    });
    return res.status(200).json(shop);
  } catch (error) {
    return res.status(500).json({ message: `delete item error ${error}` });
  }
};

export const getItemByCity = async (req, res) => {
  try {
    const { city } = req.params;
    if (!city) {
      return res.status(400).json({ message: "city is required" });
    }

    const shops = await Shop.find({
      city: { $regex: new RegExp(`^${city}$`, "i") },
    }).populate("items");
    if (!shops) {
      return res.status(400).json({ message: "Shops not found" });
    }
    const shopIds = shops.map((shop) => shop._id);

    const items = await Item.find({ shop: { $in: shopIds } });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: `get item by city error ${error}` });
  }
};
