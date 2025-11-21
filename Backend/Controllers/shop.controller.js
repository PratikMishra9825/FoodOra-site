import Shop from "../Models/shop.models.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

export const createEditShop = async (req, res) => {
  try {
    const { name, address, city, state } = req.body;
    let image;
    if (req.file) {
      // if there is a file in the request from frontend
      image = await uploadOnCloudinary(req.file.path); // upload the f
      //ile to cloudinary and get the url
    }
    let shop = await Shop.findOne({ owner: req.userId }); // check if the user already has a shop
    if (!shop) {
      const shop = await Shop.create({
        name,
        city,
        state,
        address,
        image,
        owner: req.userId,
      });
    } else {
      shop = await Shop.findByIdAndUpdate(
        shop._id,
        {
          name,
          city,
          state,
          address,
          image,
          owner: req.userId,
        },
        { new: true }
      ); // new: true means return the updated shop
    }

    await shop.populate("owner items"); // await shop.populate("owner") का मतलब है कि owner फील्ड में सिर्फ user की ID थी, लेकिन अब वह पूरी user की जानकारी (जैसे नाम, ईमेल आदि) से भर जाएगी।
    // इससे जब आप shop का डेटा भेजते हैं, तो उसमें owner की पूरी डिटेल्स मिलती हैं, सिर्फ उसकी ID नहीं।

    return res.status(201).json(shop);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMyShop = async (req, res) => {
  try {
    const shop = await Shop.findOne({ owner: req.userId })
      .populate(
        "owner" // populate("owner") का मतलब है कि shop के साथ-साथ उसके owner की पूरी जानकारी भी मिल जाएगी।
      )
      .populate({
        path: "items", //  Populate the items field
        options: { sort: { createdAt: -1 } }, // Sort items by createdAt in descending order
      });
    if (!shop) {
      return null;
    }
    return res.status(200).json(shop);
  } catch (error) {
    return res.status(500).json({ message: `get my shop error ${error}` });
  }
};

export const getShopByCity = async (req, res) => {
  try {
    const { city } = req.params;

    const shops = await Shop.find({
      city: { $regex: new RegExp(`^${city}$`, "i") },
    }).populate("items");
    if (!shops) {
      return res.status(400).json({ message: "Shops not found" });
    }
    return res.status(200).json(shops);
  } catch (error) {
    return res.status(500).json({ message: `get shop by city ${error}` });
  }
};
