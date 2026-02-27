import { Target, Eye, Zap, Users } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text Section */}
        <div>
         
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-black sm:text-5xl flex items-center gap-3">
            <Users className="text-orange-500" size={40} />
            About Us
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Welcome to our application. We are committed to building tools that 
            simplify your workflow and spark creativity. Learn more about our 
            mission to redefine digital experiences.
          </p>
          
          <div className="mt-8 flex gap-4">
            <button className="rounded-md bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-orange-600 transition flex items-center gap-2">
              <Eye size={18} />
              Our Vision
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-6">
          <div className="bg-orange-50 p-6 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="bg-orange-500 p-3 rounded-lg">
                <Target className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-black">Our Mission</h3>
                <p className="text-gray-600 text-sm">To empower developers worldwide</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 p-6 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="bg-orange-500 p-3 rounded-lg">
                <Eye className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-black">Our Vision</h3>
                <p className="text-gray-600 text-sm">Redefine digital experiences</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 p-6 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="bg-orange-500 p-3 rounded-lg">
                <Zap className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-black">Our Values</h3>
                <p className="text-gray-600 text-sm">Innovation, Quality, Collaboration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
