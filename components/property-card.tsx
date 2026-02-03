import Image from "next/image"
import { Bed, Bath, Square, MapPin, Mail, Phone } from "lucide-react"

interface PropertyCardProps {
  property: {
    id: number
    image: string
    price: number
    address: string
    city: string
    state: string
    zip: string
    beds: number
    baths: number
    sqft: number
    dealType: string
  }
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-[#e2e8f0] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={property.image || "/placeholder.svg"}
          alt={property.address}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Deal Type Badge */}
        <span className="absolute top-3 left-3 px-3 py-1 bg-[#06477f] text-white text-xs font-semibold rounded-full">
          {property.dealType}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <p className="text-2xl font-bold text-[#06477f] mb-2">
          {formatPrice(property.price)}
        </p>

        {/* Address */}
        <div className="flex items-start gap-2 text-[#64748b] mb-4">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p className="text-sm">
            {property.address}<br />
            {property.city}, {property.state} {property.zip}
          </p>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-4 text-[#1a1a1a] mb-5">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-[#1585e3]" />
            <span className="text-sm font-medium">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-[#1585e3]" />
            <span className="text-sm font-medium">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="w-4 h-4 text-[#1585e3]" />
            <span className="text-sm font-medium">{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-[#1585e3] text-[#1585e3] font-semibold rounded-lg hover:bg-[#1585e3] hover:text-white transition-all duration-300">
            <Phone className="w-4 h-4" />
            Contact
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-[#1585e3] text-[#1585e3] font-semibold rounded-lg hover:bg-[#1585e3] hover:text-white transition-all duration-300">
            <Mail className="w-4 h-4" />
            Email
          </button>
        </div>
      </div>
    </article>
  )
}
