import { itemFromObject } from "../models/itemModel.js";
import { items } from "../data/items.js";
import { Console } from "console";

let activeFilter = "ทั้งหมด"; // Default to showing all

/** @type {import("express").RequestHandler} */
export const createItem = async (req, res) => {
  try {
    const item = itemFromObject(req.body);
    items.push(item);
    res.status(200).json({ message: "OK" });
  } catch (e) {
    console.error(e);
    res.status(400).json({ error: "Bad Request" });
  }
};

/** @type {import("express").RequestHandler} */
export const getItems = async (req, res) => {
  // res.status(200).json(items);
  try {
    if (activeFilter === "ทั้งหมด") {
      // Return all items
      return res.status(200).json(items);
    } else {
      // Return only items belonging to activeFilter
      const filteredItems = items.filter((item) => item.name === activeFilter);
      return res.status(200).json(filteredItems);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

/** @type {import("express").RequestHandler} */
export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;   // Get the "id" from the URL, e.g. /items/123

    // We'll iterate with a for loop to find the item's index
    let foundIndex = -1;
    for (let i = 0; i < items.length; i++) {
      if (items[i]._id === parseInt(id, 10)) {
        foundIndex = i;
        break;
      }
    }

    // If we didn't find any item with matching _id
    if (foundIndex === -1) {
      return res.status(404).json({ error: "Item not found" });
    }

    // Remove the item from the array
    items.splice(foundIndex, 1);

    // Respond with a success message
    res.status(200).send("OK");
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/** @type {import("express").RequestHandler} */
export const filterItems = async (req, res) => {
  // CODE HERE
  // res.status(501).send("Unimplemented");
  try {
    const { name } = req.body; // e.g., { name: "Alice" }
    // If the filter is "-- ทั้งหมด --", store that
    // Otherwise, store the person's name
    activeFilter = name || "ทั้งหมด"; 

    // No body returned, just send status 200
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};