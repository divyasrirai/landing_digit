// components/LibrarySection.tsx

const libraryData = [
  {
    title: "Book Lending Services",
    description: "Access our vast collection of physical and digital resources with a seamless, user-friendly checkout process.",
    img: "/images/lib4.jpg"
  },
  {
    title: "Organized Archive & Racks",
    description: "Browse through systematically categorized aisles, ensuring you find the exact materials you need.",
    img: "/images/lib2.jpg"
  },
  {
    title: "Dedicated Study Spaces",
    description: "Immerse yourself in a quiet, ergonomic environment designed to foster deep focus and academic excellence.",
    img: "/images/lib3.jpg"
  }
];

export default function LibrarySection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 tracking-tight">
        Library Facilities & Staff
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {libraryData.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 ease-in-out border border-gray-100"
          >
            {/* Image Container */}
            <div className="h-56 w-full overflow-hidden bg-gray-200">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" 
              />
            </div>
            
            {/* Content Container */}
            <div className="p-8">
              <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-700 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}