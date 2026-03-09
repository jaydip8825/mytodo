import Todo from "../models/Todo.js";

// ADD TODO
export const addTodo = async (req, res) => {
  try {
    const { title } = req.body;

    const todo = new Todo({ title });
    await todo.save();

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL TODOS
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE TODO
export const deleteTodo = async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);

    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// UPDATE TODO
export const updateTodo = async (req, res) => {
  try {
    const { title } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title },
      { new: true }
    );

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};