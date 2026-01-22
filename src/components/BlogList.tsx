import { useQuery } from "@tanstack/react-query"
import { getBlogs, Blog } from "../lib/api"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

type Props = {
  onSelect: (id: number) => void
}

export default function BlogList({ onSelect }: Props) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  })

  if (isLoading)
    return (
      <div className="space-y-4">
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
    )

  if (isError) return <p className="text-red-500">Failed to load blogs</p>

  return (
    <div className="space-y-4">
      {data?.map((blog: Blog) => (
        <Card
          key={blog.id}
          onClick={() => onSelect(blog.id!)}
          className="cursor-pointer rounded-xl transition-all hover:shadow-xl hover:-translate-y-1"
        >
          <CardContent className="p-4 space-y-2">
            <div className="flex flex-wrap gap-2">
              {blog.category.map((cat) => (
                <Badge key={cat} variant="secondary">
                  {cat}
                </Badge>
              ))}
            </div>

            <h3 className="font-semibold text-lg leading-tight">
              {blog.title}
            </h3>

            <p className="text-sm text-muted-foreground line-clamp-2">
              {blog.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}







// import { useQuery } from "@tanstack/react-query"
// import { getBlogs } from "../lib/api"

// export default function BlogList({
//   onSelect,
// }: {
//   onSelect: (id: number) => void
// }) {
//   const { data, isLoading, error } = useQuery({
//     queryKey: ["blogs"],
//     queryFn: getBlogs,
//   })

//   if (isLoading) return <p>Loading blogs...</p>
//   if (error) return <p>Error loading blogs</p>

//   return (
//     <div className="space-y-4">
//       {data?.map((blog) => (
//         <div
//           key={blog.id}
//           onClick={() => onSelect(blog.id!)}
//           className="bg-white p-4 rounded shadow cursor-pointer hover:bg-gray-50"
//         >
//           <h2 className="font-semibold">{blog.title}</h2>
//           <p className="text-sm text-gray-500">
//             {blog.description}
//           </p>
//         </div>
//       ))}
//     </div>
//   )
// }



// import { useQuery } from "@tanstack/react-query"
// import { getBlogs } from "../lib/api"

// export default function BlogList() {
//   const { data, isLoading, error } = useQuery({
//     queryKey: ["blogs"],
//     queryFn: getBlogs,
//   })

//   if (isLoading) return <p>Loading blogs...</p>
//   if (error) return <p>Error loading blogs</p>

//   return (
//     <div className="space-y-4">
//       {data?.map((blog) => (
//         <div
//           key={blog.id}
//           className="bg-white p-4 rounded shadow cursor-pointer"
//         >
//           <h2 className="font-semibold">{blog.title}</h2>
//           <p className="text-sm text-gray-500">{blog.description}</p>
//         </div>
//       ))}
//     </div>
//   )
// }
