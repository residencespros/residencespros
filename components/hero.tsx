import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt="Beautiful residential neighborhood"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#06477f]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 md:px-8 lg:px-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 text-balance leading-tight">
          Find Your Best Residence — Off-Market Homes
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto text-pretty">
          Private real estate platform. No agents. No commissions.
        </p>
      </div>
    </section>
  )
}
