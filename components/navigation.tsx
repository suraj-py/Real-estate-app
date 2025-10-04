import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navigation() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5 text-gray-900"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white text-sm font-medium hover:text-gray-200">
              Home
            </Link>
            <Link href="/about" className="text-white text-sm font-medium hover:text-gray-200">
              About
            </Link>
            <Link href="/buy" className="text-white text-sm font-medium hover:text-gray-200">
              Buy
            </Link>
            <Link href="/sell" className="text-white text-sm font-medium hover:text-gray-200">
              Sell
            </Link>
            <Link href="/contact" className="text-white text-sm font-medium hover:text-gray-200">
              Contact
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="text-white hover:bg-white/10">
            Sign In
          </Button>
          <Button className="bg-white text-gray-900 hover:bg-gray-100">Get Started</Button>
        </div>
      </div>
    </nav>
  )
}
