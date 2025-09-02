import Navbar from "@/components/navbar"
import Footer from "../components/footer"

export const metadata = {
  title: "About - Algorithm Visualizer",
  description: "Learn about Yatin Sharma, the developer behind Algorithm Visualizer.",
}

export default function AboutLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Algorithm Visualizer" />
      {children}
      <Footer />
    </div>
  )
}
