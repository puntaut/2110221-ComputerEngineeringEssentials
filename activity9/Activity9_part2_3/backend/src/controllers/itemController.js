import Item from "../models/itemModel.js";

export const createItem = async (req, res) => {
  try {
    const newItem = new Item(req.body);
    await newItem.save();

    res.status(200).json({ message: "OK" });
  } catch (err) {
    if (err.name === "ValidationError") {
      res.status(400).json({ error: "Bad Request" });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};

export const getItems = async (req, res) => {
  const items = await Item.find();

  res.status(200).json(items);
};

export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const result = await Item.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ error: "Item not found" });
    }
    console.log(result);
    res.status(200).json({ message: "OK" });
  } catch (e) {
    console.error(e);
    res.status(400).json({ error: "Bad Request" });
  }
};

export const filterItems = async (req, res) => {
  // TODO3: implement this filter function
  // WARNING: you are not allowed to query all items and do something to filter it afterward.
  // Otherwise, you will be punished by -0.5 scores for this part
  // res.status(501).send("Unimplemented");
  try {
    console.log(req.body);
    let filter = req.body.name;
    let lower = req.body.lower;
    let upper = req.body.upper;
    let items = null;
    if(filter=="ทั้งหมด") {
      items = await Item.find({ $and:[{price:{$gte:lower}},{price:{$lte:upper}}] });
    }
    else {
      items = await Item.find({ name:filter, $and:[{price:{$gte:lower}},{price:{$lte:upper}}] });
    }
    res.status(200).json(items);
    console.log(items);
  } catch (e) {
    console.error(e);
    res.status(400).json({ error: "Bad Request" });
  }
};
