import { isValidObjectId } from "mongoose";
import User from "../../model/User";
import conectDB from "../../utils/conectDB";
import { getSession } from "next-auth/react";
import { sortTodos } from "../../utils/sortTodos";
import { STATUS_IDS } from "../../utils/statuses";

const isFilled = (value) => typeof value === "string" && value.trim() !== "";

async function handler(req, res) {
  try {
    await conectDB();
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ status: "failed", message: "Error in connecting to DB" });
  }

  const session = await getSession({ req });
  if (!session) {
    return res
      .status(401)
      .json({ status: "failed", message: "You are not logged in" });
  }
  const user = await User.findOne({ email: session.user.email });
  if (!user) {
    return res
      .status(404)
      .json({ status: "failed", message: "User not found" });
  }

  if (req.method === "POST") {
    const { title, status, description } = req.body;

    if (!isFilled(title)) {
      return res
        .status(422)
        .json({ status: "failed", message: "Title is required!" });
    }
    if (!STATUS_IDS.includes(status)) {
      return res
        .status(422)
        .json({ status: "failed", message: "Invalid status!" });
    }
    user.todos.push({
      title: title.trim(),
      status,
      description: typeof description === "string" ? description : "",
      order: Date.now(),
    });
    await user.save();

    res.status(201).json({ status: "success", message: "Todo created!" });
  } else if (req.method === "GET") {
    const sortedData = sortTodos(user.todos);
    res.status(200).json({ status: "success", data: { todos: sortedData } });
  } else if (req.method === "PATCH") {
    const { id, title, status, description, order } = req.body;
    if (!isValidObjectId(id)) {
      return res.status(422).json({ status: "failed", message: "Invalid ID" });
    }

    // Only the fields that were sent are updated
    const changes = {};
    if (title !== undefined) {
      if (!isFilled(title)) {
        return res
          .status(422)
          .json({ status: "failed", message: "Title is required!" });
      }
      changes["todos.$.title"] = title.trim();
    }
    if (status !== undefined) {
      if (!STATUS_IDS.includes(status)) {
        return res
          .status(422)
          .json({ status: "failed", message: "Invalid status!" });
      }
      changes["todos.$.status"] = status;
    }
    if (typeof description === "string") {
      changes["todos.$.description"] = description;
    }
    if (Number.isFinite(order)) changes["todos.$.order"] = order;
    if (Object.keys(changes).length === 0) {
      return res
        .status(422)
        .json({ status: "failed", message: "Nothing to update!" });
    }

    const result = await User.updateOne(
      { _id: user._id, "todos._id": id },
      { $set: changes }
    );
    if (result.matchedCount === 0) {
      return res
        .status(404)
        .json({ status: "failed", message: "Todo not found" });
    }
    res.status(200).json({ status: "success", message: "Todo updated!" });
  } else if (req.method === "DELETE") {
    const { id } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(422).json({ status: "failed", message: "Invalid ID" });
    }

    try {
     
      const result = await User.updateOne(
        { _id: user._id, "todos._id": id },
        { $pull: { todos: { _id: id } } }
      );

      if (result.modifiedCount === 0) {
        return res
          .status(404)
          .json({ status: "failed", message: "Todo not found" });
      }

      res.status(200).json({ status: "success", message: "Todo deleted!" });
    } catch (err) {
      console.error("Error deleting todo:", err);
      res.status(500).json({ status: "failed", message: err.message });
    }
  }
}

export default handler;
