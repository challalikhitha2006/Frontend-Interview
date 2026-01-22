import { useState } from "react"
import BlogList from "./components/BlogList"
import BlogDetail from "./components/BlogDetail"
import CreateBlog from "./components/CreateBlog"

export default function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted p-6">
      <h1 className="text-4xl font-bold text-center mb-8">
        CA Monk Blog Application
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {/* Left Panel */}
        <div className="lg:col-span-1 space-y-6">
          <CreateBlog />
          <BlogList onSelect={setSelectedId} />
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-3">
          {selectedId ? (
            <BlogDetail id={selectedId} />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground text-lg">
              Select a blog to view details
            </div>
          )}
        </div>
      </div>
    </div>
  )
}








// import { useState } from "react"
// import BlogList from "./components/BlogList"
// import BlogDetail from "./components/BlogDetail"
// import CreateBlog from "./components/CreateBlog"

// export default function App() {
//   const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null)

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold text-center mb-6">
//         CA Monk Blog App
//       </h1>

//       <div className="grid md:grid-cols-3 gap-6">
//         <BlogList onSelect={setSelectedBlogId} />
//         {selectedBlogId && <BlogDetail blogId={selectedBlogId} />}
//         <CreateBlog />
//       </div>
//     </div>
//   )
// }




// import BlogList from "./components/BlogList"
// import BlogDetail from "./components/BlogDetail"
// import CreateBlog from "./components/CreateBlog"

// export default function App() {
//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold text-center mb-6">CA Monk Blog App</h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="md:col-span-1">
//           <BlogList />
//         </div>

//         <div className="md:col-span-2 space-y-6">
//           <BlogDetail />
//           <CreateBlog />
//         </div>
//       </div>
//     </div>
//   )
// }





// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
