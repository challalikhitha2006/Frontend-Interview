import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createBlog } from "../lib/api"
import { useState } from "react"

export default function CreateBlog() {
  const queryClient = useQueryClient()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [content, setContent] = useState("")

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] })
      setTitle("")
      setDescription("")
      setContent("")
    },
  })

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-bold mb-4">Create Blog</h2>

      <input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <textarea
        className="border p-2 w-full mb-2"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={() =>
          mutation.mutate({
            title,
            description,
            content,
            category: ["TECH"],
            date: new Date().toISOString(),
            coverImage:
              "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
          })
        }
        className="bg-black text-white px-4 py-2 rounded"
      >
        Create
      </button>
    </div>
  )
}
