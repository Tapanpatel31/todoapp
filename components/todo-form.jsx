"use client";

import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo } from "@/actions/todo-action";
import { toast } from "sonner";

const TodoForm = () => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const mutation = useMutation({
    mutationFn: (data) => addTodo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["todos"]})
      toast.success("Task Added SuccessFully");
    },
    onError: () => {
      toast.error("Failed to add todo");
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await mutation.mutate(
      { title },
      {
        onSuccess: () => {
          setTitle("");
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
      <Input
        type={"text"}
        placeholder="Add a new Task"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        className={"flex-1 "}
        disabled={mutation.isPending}
      />

      <Button type="submit">
        <Plus size={20} className="mr-2" />
        {mutation.isPending ? "Adding..." : "Add"}
      </Button>
    </form>
  );
};

export default TodoForm;
