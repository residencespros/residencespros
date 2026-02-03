"use client"

import { useState } from "react"
import { Search, ChevronDown, SlidersHorizontal, Shield, X } from "lucide-react"

const listingTypes = ["Buy", "Sale", "Rent"]
const priceRanges = ["Any Price", "$0-$100k", "$100k-$250k", "$250k-$500k", "$500k-$1M", "$1M+"]
const residenceTypes = ["Any Type", "Single Family", "Condo", "Townhouse", "Multi-Family", "Land", "Commercial"]
const dealTypes = ["All Deals", "Off-Market", "Direct Owner Sale", "Rent-to-Own", "Investor Deal"]
const bedBathOptions = ["Any", "1+", "2+", "3+", "4+", "5+"]

export function SearchFilter() {
  const [listingType, setListingType] = useState("Buy")
  const [showMoreFilters, setShowMoreFilters] = useState(false)
  const [militaryToggle, setMilitaryToggle] = useState(false)
  const [showMilitaryFilters, setShowMilitaryFilters] = useState(false)

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-white shadow-lg border-b border-[#e2e8f0]">
      <div className="w-full px-4 md:px-8 lg:px-12 py-4">
        {/* Main Filter Row */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Location Input */}
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Country, City, or Zip"
              className="w-full px-4 py-3 border-2 border-[#e2e8f0] rounded-lg text-[#1a1a1a] placeholder:text-[#64748b] focus:border-[#1585e3] focus:outline-none transition-colors"
            />
          </div>

          {/* Listing Type Selector */}
          <div className="flex rounded-lg border-2 border-[#e2e8f0] overflow-hidden">
            {listingTypes.map((type) => (
              <button
                key={type}
                onClick={() => setListingType(type)}
                className={`px-4 py-3 font-medium text-sm transition-all duration-200 ${
                  listingType === type
                    ? "bg-[#1585e3] text-white"
                    : "bg-white text-[#06477f] hover:bg-[#f1f5f9]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Price Dropdown */}
          <SelectDropdown options={priceRanges} placeholder="Price" />

          {/* Residence Type */}
          <SelectDropdown options={residenceTypes} placeholder="Residence Type" className="hidden md:block" />

          {/* Deal Type */}
          <SelectDropdown options={dealTypes} placeholder="Deal Type" className="hidden lg:block" />

          {/* Beds/Baths */}
          <div className="hidden xl:flex items-center gap-2">
            <SelectDropdown options={bedBathOptions} placeholder="Beds" small />
            <SelectDropdown options={bedBathOptions} placeholder="Baths" small />
          </div>

          {/* More Filters Button */}
          <button
            onClick={() => setShowMoreFilters(!showMoreFilters)}
            className="flex items-center gap-2 px-4 py-3 bg-white border-2 border-[#e2e8f0] text-[#06477f] font-medium rounded-lg hover:border-[#1585e3] hover:text-[#1585e3] transition-all duration-200"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">More Filters</span>
          </button>

          {/* Military Toggle */}
          <button
            onClick={() => {
              setMilitaryToggle(!militaryToggle)
              setShowMilitaryFilters(!militaryToggle)
            }}
            className={`flex items-center gap-2 px-4 py-3 border-2 font-medium rounded-lg transition-all duration-200 ${
              militaryToggle
                ? "bg-[#1585e3] border-[#1585e3] text-white"
                : "bg-white border-[#e2e8f0] text-[#06477f] hover:border-[#1585e3] hover:text-[#1585e3]"
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">Military</span>
          </button>

          {/* Search Button */}
          <button className="flex items-center gap-2 px-6 py-3 bg-[#1585e3] text-white font-semibold rounded-lg hover:bg-[#06477f] transition-all duration-200">
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        {/* Mobile Hidden Filters */}
        <div className="flex flex-wrap items-center gap-3 mt-3 md:hidden">
          <SelectDropdown options={residenceTypes} placeholder="Residence Type" />
          <SelectDropdown options={dealTypes} placeholder="Deal Type" />
        </div>

        {/* More Filters Panel */}
        {showMoreFilters && (
          <div className="mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[#06477f]">Advanced Filters</h3>
              <button
                onClick={() => setShowMoreFilters(false)}
                className="p-1 text-[#64748b] hover:text-[#06477f] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <FilterInput label="Min Square Footage" placeholder="e.g. 1000" />
              <FilterInput label="Max Square Footage" placeholder="e.g. 5000" />
              <FilterInput label="Min Lot Size (acres)" placeholder="e.g. 0.5" />
              <FilterInput label="Max Lot Size (acres)" placeholder="e.g. 10" />
              <FilterInput label="Year Built (From)" placeholder="e.g. 1990" />
              <FilterInput label="Year Built (To)" placeholder="e.g. 2024" />
              <SelectDropdown 
                options={["Any", "Conventional", "FHA", "VA", "Owner Financing", "Cash Only"]} 
                placeholder="Financing Options"
                fullWidth
              />
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#06477f]">Investment Metrics</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="ROI %"
                    className="flex-1 px-3 py-2 border-2 border-[#e2e8f0] rounded-lg text-sm focus:border-[#1585e3] focus:outline-none transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Cap Rate %"
                    className="flex-1 px-3 py-2 border-2 border-[#e2e8f0] rounded-lg text-sm focus:border-[#1585e3] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Military Filters Panel */}
        {showMilitaryFilters && (
          <div className="mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[#06477f] flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#1585e3]" />
                Military Filters
              </h3>
              <button
                onClick={() => setShowMilitaryFilters(false)}
                className="p-1 text-[#64748b] hover:text-[#06477f] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <SelectDropdown 
                options={["Any", "30 days", "60 days", "90 days", "6 months", "1 year"]} 
                placeholder="PCS Timeline"
                fullWidth
              />
              <FilterInput label="Distance to Base (miles)" placeholder="e.g. 10" />
              <FilterInput label="Max BAH Rate" placeholder="e.g. 2500" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SelectDropdown({ 
  options, 
  placeholder, 
  className = "",
  small = false,
  fullWidth = false
}: { 
  options: string[]
  placeholder: string
  className?: string
  small?: boolean
  fullWidth?: boolean
}) {
  return (
    <div className={`relative ${fullWidth ? "w-full" : ""} ${className}`}>
      <select
        className={`appearance-none bg-white border-2 border-[#e2e8f0] rounded-lg text-[#06477f] font-medium cursor-pointer hover:border-[#1585e3] focus:border-[#1585e3] focus:outline-none transition-colors pr-10 ${
          small ? "px-3 py-2 text-sm min-w-[80px]" : "px-4 py-3 min-w-[140px]"
        } ${fullWidth ? "w-full" : ""}`}
        defaultValue=""
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b] pointer-events-none`} />
    </div>
  )
}

function FilterInput({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-[#06477f]">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full px-3 py-2 border-2 border-[#e2e8f0] rounded-lg text-sm focus:border-[#1585e3] focus:outline-none transition-colors"
      />
    </div>
  )
}
