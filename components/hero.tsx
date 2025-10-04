import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/hero-bg.jpeg?height=600&width=1920&query=luxury+house+at+dusk+with+lights)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-balance">
          Unlock Your Dream Home Today!
        </h1>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
          Explore a wide range of the finest properties that suit your needs and
          desires. From luxury apartments to family homes, we have something to
          suit your lifestyle.
        </p>

        <div className="bg-white rounded-lg p-4 shadow-xl flex flex-col md:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
              Location
            </label>
            <Input placeholder="Enter location" className="w-full" />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
              Guest Type
            </label>
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="family">Family</SelectItem>
                <SelectItem value="single">Single</SelectItem>
                <SelectItem value="couple">Couple</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
              Budget
            </label>
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Under $500k</SelectItem>
                <SelectItem value="mid">$500k - $1M</SelectItem>
                <SelectItem value="high">Over $1M</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            size="lg"
            className="bg-gray-900 hover:bg-gray-800 w-full md:w-auto"
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>
    </section>
  );
}
