    import express from "express";
    import Todo from "../models/Todo.js";

    const router = express.Router();


    // CREATE TODO
    router.post("/add", async (req, res) => {
        try {
            const { title } = req.body;

            const newTodo = new Todo({ title });
            await newTodo.save();

            res.json(newTodo);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });


    // GET ALL TODOS
    router.get("/", async (req, res) => {
        try {
            const todos = await Todo.find();
            res.json(todos);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });


    // DELETE TODO
    router.delete("/delete/:id", async (req, res) => {
        try {
            await Todo.findByIdAndDelete(req.params.id);
            res.json({ message: "Todo Deleted Successfully" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    });


    //Update Todos
    router.put("/update/:id", async (req, res) => {
        try {
            const { title } = req.body;
            const updatedTodo = await Todo.findByIdAndUpdate(
                req.params.id,
                { title },
                { new: true }
            );
            res.json(updatedTodo);
        }

        catch (error) {
            res.status(500).json({ message: error.message });
        }
    })


    export default router;