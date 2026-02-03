"use client"

import { useState } from "react"
import { PropertyCard } from "./property-card"
import { Sidebar } from "./sidebar"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Sample property data
const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop&q=60",
    price: 425000,
    address: "123 Oak Street",
    city: "Austin",
    state: "TX",
    zip: "78701",
    beds: 4,
    baths: 3,
    sqft: 2450,
    dealType: "Off-Market"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=60",
    price: 599000,
    address: "456 Pine Avenue",
    city: "San Diego",
    state: "CA",
    zip: "92101",
    beds: 5,
    baths: 4,
    sqft: 3200,
    dealType: "Direct Owner Sale"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60",
    price: 350000,
    address: "789 Maple Drive",
    city: "Denver",
    state: "CO",
    zip: "80202",
    beds: 3,
    baths: 2,
    sqft: 1850,
    dealType: "Rent-to-Own"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60",
    price: 275000,
    address: "321 Cedar Lane",
    city: "Phoenix",
    state: "AZ",
    zip: "85001",
    beds: 3,
    baths: 2,
    sqft: 1650,
    dealType: "Investor Deal"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&auto=format&fit=crop&q=60",
    price: 485000,
    address: "654 Birch Road",
    city: "Seattle",
    state: "WA",
    zip: "98101",
    beds: 4,
    baths: 3,
    sqft: 2100,
    dealType: "Off-Market"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&auto=format&fit=crop&q=60",
    price: 320000,
    address: "987 Elm Street",
    city: "Nashville",
    state: "TN",
    zip: "37201",
    beds: 3,
    baths: 2,
    sqft: 1750,
    dealType: "Direct Owner Sale"
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&auto=format&fit=crop&q=60",
    price: 725000,
    address: "147 Walnut Way",
    city: "Miami",
    state: "FL",
    zip: "33101",
    beds: 5,
    baths: 4,
    sqft: 3500,
    dealType: "Off-Market"
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=60",
    price: 395000,
    address: "258 Spruce Court",
    city: "Charlotte",
    state: "NC",
    zip: "28201",
    beds: 4,
    baths: 3,
    sqft: 2300,
    dealType: "Rent-to-Own"
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&auto=format&fit=crop&q=60",
    price: 550000,
    address: "369 Aspen Blvd",
    city: "Portland",
    state: "OR",
    zip: "97201",
    beds: 4,
    baths: 3,
    sqft: 2650,
    dealType: "Investor Deal"
  },
]

export function ListingsSection() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6
  const totalPages = Math.ceil(properties.length / itemsPerPage)

  const currentProperties = properties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <section className="w-full px-4 md:px-8 lg:px-12 py-12 bg-[#f8fafc]">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Listings Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#06477f]">
              Featured Properties
            </h2>
            <p className="text-[#64748b]">
              {properties.length} listings found
            </p>
          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {currentProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border-2 border-[#e2e8f0] text-[#06477f] hover:border-[#1585e3] hover:text-[#1585e3] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === page
                    ? "bg-[#1585e3] text-white"
                    : "border-2 border-[#e2e8f0] text-[#06477f] hover:border-[#1585e3] hover:text-[#1585e3]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border-2 border-[#e2e8f0] text-[#06477f] hover:border-[#1585e3] hover:text-[#1585e3] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <Sidebar />
      </div>
    </section>
  )
}
