import Navbar from "@/components/navbar"
import Footer from "../components/footer"

export const metadata = {
  title: "Code Playground - Algorithm Visualizer",
  description: "Interactive code playground to write, run, and visualize algorithms.",
}

export default function CodePlaygroundLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Algorithm Visualizer" />
      {children}
      <Footer />
    </div>
  )
}
