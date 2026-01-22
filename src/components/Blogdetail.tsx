import { useQuery } from "@tanstack/react-query"
import { getBlogById } from "../lib/api"
// import { Card, CardContent } from "../ui/card"
import { Card, CardContent } from "@/components/ui/card"
// import { Skeleton } from "../ui/skeleton"
import { Skeleton } from "@/components/ui/skeleton"
type Props = {
  id: number
}

export default function BlogDetail({ id }: Props) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog", id],
    queryFn: () => getBlogById(id),
  })

  if (isLoading) {
    return <Skeleton className="h-[520px] rounded-xl" />
  }

  if (isError || !data) {
    return (
      <div className="text-center text-red-500 mt-10">
        Failed to load blog
      </div>
    )
  }

  return (
    <Card className="rounded-xl overflow-hidden shadow-lg">
      {/* Cover Image */}
      <img
        src={data.coverImage}
        alt={data.title}
        className="h-64 w-full object-cover"
      />

      <CardContent className="p-6 space-y-4">
        <h2 className="text-3xl font-bold">{data.title}</h2>

        <p className="text-sm text-muted-foreground">
          {new Date(data.date).toLocaleDateString()}
        </p>

        <p className="text-base leading-relaxed whitespace-pre-line">
          {data.content}
        </p>
      </CardContent>
    </Card>
  )
}
















// import { useQuery } from "@tanstack/react-query"
// import { getBlogById } from "../lib/api"

// export default function BlogDetail({ blogId }: { blogId: number }) {
//   const { data, isLoading, error } = useQuery({
//     queryKey: ["blog", blogId],
//     queryFn: () => getBlogById(blogId),
//   })

//   if (isLoading) return <p>Loading blog...</p>
//   if (error) return <p>Error loading blog</p>
//   if (!data) return null

//   return (
//     <div className="bg-white p-6 rounded shadow md:col-span-2">
//       <img
//         src={data.coverImage}
//         alt={data.title}
//         className="w-full h-48 object-cover rounded mb-4"
//       />
//       <h2 className="text-2xl font-bold mb-2">{data.title}</h2>
//       <p className="text-gray-600">{data.content}</p>
//     </div>
//   )
// }




// import { useQuery } from "@tanstack/react-query"
// import { getBlogById } from "../lib/api"

// export default function BlogDetail() {
//   const blogId = 1 // simple static selection for assignment

//   const { data, isLoading } = useQuery({
//     queryKey: ["blog", blogId],
//     queryFn: () => getBlogById(blogId),
//   })

//   if (isLoading) return <p>Loading blog...</p>
//   if (!data) return null

//   return (
//     <div className="bg-white p-6 rounded shadow">
//       <img
//         src={data.coverImage}
//         alt={data.title}
//         className="w-full h-48 object-cover rounded mb-4"
//       />
//       <h2 className="text-2xl font-bold mb-2">{data.title}</h2>
//       <p className="text-gray-600">{data.content}</p>
//     </div>
//   )
// }
