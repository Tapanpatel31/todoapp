"use server";
import { connectDB } from "@/lib/db";
import Todo from "@/models/todo";
import { todoSchema } from "@/schemas/todo-schema";
import { success } from "zod";

export async function addTodo(data) {
  await connectDB();
  const validatedFields = todoSchema.safeParse(data);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  try {
    const newTodo = await Todo.create(validatedFields.data);
    return JSON.parse(JSON.stringify(newTodo));
  } catch (error) {
    console.error("Failed to create new todo:", error);
    return { error: "failed to create todo" };
  }
}

export async function getTodo() {
  await connectDB();

  try {
    const todo = await Todo.find({}).sort({ createdAt: -1 });
    return JSON.parse(JSON.stringify(todo));
  } catch (error) {
    console.error("Failed to fetch todos:", error);
    throw new Error("Failed to fetch data");
  }
}

export async function todoToggle(id, completed) {
  await connectDB();
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { completed },
      { new: true },
    );
    return JSON.parse(JSON.stringify(updatedTodo));
  } catch (error) {
    console.error("Failed to toggle todos:", error);
    throw new Error("Failed to toggle todos");
  }
}
export async function deleteTodo(id) {
  await connectDB();
  try {
    await Todo.findByIdAndDelete(id);
    return {
      success: true,
    };
  } catch (error) {
    console.error("Failed to toggle todos:", error);
    throw new Error("Failed to toggle todos");
  }
}
