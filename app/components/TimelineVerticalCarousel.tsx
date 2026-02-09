'use client'

import { useEffect, useState } from 'react'
import { TimelineVerticalCarouselData as TimelineData } from './TimelineData'
import Select from "./Select";

interface TimelineItem {
  id: number
  company: string
  position: string
  description: string
  image: string
}

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
     const [role, setRole] = useState("");

  // Auto-play every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TimelineData.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-[80vh] top-0 overflow-hidden">
      {TimelineData.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${item.image})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Optional overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <div className="relative container mx-auto z-10 flex h-full items-center px-6 xl:px-20">
            <div className="max-w-xl text-white mb-64 z-50">
               <p className="mb-2 text-xl text-[#1F3262]">
                  {item.SubHeader}
                </p>

              <h2 className="mb-4 text-3xl xl:text-5xl font-bold">
                {item.Header}
              </h2>

              <p className="mb-6 text-base text-gray-200">
                {item.description}
              </p>

              <div className="relative flex gap-4 z-50">
                <button className="px-6 py-3 text-[16px] font-semibold rounded-3xl text-white bg-gradient-to-r from-[#7B0848] to-[#A41256] hover:from-[#A41256] hover:to-[#7B0848] transition">
                  About Us 
                </button>
                <button className="px-6 py-3 text-[16px] font-semibold rounded-3xl text-black bg-white hover:to-[#f4f4f4] transition">
                  About Us
                </button>
              </div>

            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-10 w-full z-50 p-5">
        <div className="flex w-full items-center bg-white rounded-xl mx-auto p-5" style={{maxWidth: '1200px'}}>
          <div className="md:flex xl:flex w-full items-center">
            <div className="md:flex xl:flex w-full items-center mb-5 md:mb-0 lg:mb-0 xl:mb-0">
                <h1 className="text-xl w-full md:w-16 lg:w-16 xl:w-16 mb-2 md:mb-0 lg:mb-0 xl:mb-0">I am</h1>
                <Select
                  value={role}
                  className="w-full"
                  onChange={setRole}
                  placeholder="Early career researcher"
                  options={[
                    { label: "Early career researcher", value: "Earlycareerresearcher" },
                  ]}
                  // error={!role ? "Role is required" : undefined}
                />
            </div>

            <div className="md:flex xl:flex w-full items-center gap-10">
                <h1 className="text-xl md:w-full xl:w-100 text-left md:text-end xl:text-end mb-2 md:mb-0 lg:mb-0 xl:mb-0">and looking</h1>
                <div className="w-full flex items-center mb-2 md:mb-0 lg:mb-0 xl:mb-0">
                  <Select
                    value={role}
                    onChange={setRole}
                    placeholder="to learn about"
                    options={[
                      { label: "to learn about", value: "tolearnabout" },
                    ]}
                    // error={!role ? "Role is required" : undefined}
                  />
                </div>
                <Select
                  value={role}
                  onChange={setRole}
                  placeholder="Topics"
                  options={[
                    { label: "Topics", value: "Topics" },
                  ]}
                  // error={!role ? "Role is required" : undefined}
                />
             
           </div>
          </div>

            {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <div className="bg-gray-200 p-4 w-fit">
                <h1 className="text-xl">I am</h1>
              </div>
              <div className="bg-gray-200 p-4">
                <Select
                  value={role}
                  onChange={setRole}
                  placeholder="Early career researcher"
                  options={[
                    { label: "Admin", value: "admin" },
                    { label: "Editor", value: "editor" },
                    { label: "Viewer", value: "viewer" },
                  ]}
                  // error={!role ? "Role is required" : undefined}
                />
              </div>
              <div className="bg-gray-200 p-4">
                <h1 className="text-xl">and looking</h1>
              </div>
              <div className="bg-gray-200 p-4">
                <Select
                  value={role}
                  onChange={setRole}
                  placeholder="to learn about"
                  options={[
                    { label: "Admin", value: "admin" },
                    { label: "Editor", value: "editor" },
                    { label: "Viewer", value: "viewer" },
                  ]}
                  // error={!role ? "Role is required" : undefined}
                />
              </div>

              <div className="bg-gray-200 p-4">
                <Select
                  value={role}
                  onChange={setRole}
                  placeholder="to learn about"
                  options={[
                    { label: "Admin", value: "admin" },
                    { label: "Editor", value: "editor" },
                    { label: "Viewer", value: "viewer" },
                  ]}
                  // error={!role ? "Role is required" : undefined}
                />
              </div>
            </div> */}

        </div>
      </div>
      <img src="img/wave1.png" className="w-full absolute left-0 bottom-0 z-40" alt="" />
    </div>
  )
}
