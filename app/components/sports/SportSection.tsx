import React from 'react';
import Image from 'next/image';

const SportsSection = () => {
  const sportsData = [
    {
      title: "Volleyball & Outdoor Sports Arena",
      content: [
        "Our professional-grade volleyball courts feature international standard synthetic surfaces and are fully floodlit, allowing for high-intensity matches and practice sessions well into the evening.",
        "Beyond volleyball, our expansive outdoor sports complex supports a wide range of activities including athletics, football, and basketball. The infrastructure is meticulously maintained to provide optimal grip, safety, and performance for competitive inter-college tournaments and daily recreational play."
      ],
      img: "/home/ground.jpg"
    },
    {
      title: "Indoor Games & Fitness Hub",
      content: [
        "Escape the elements and sharpen your strategic skills in our modern Indoor Sports Complex. We offer dedicated arenas for table tennis, badminton, and specialized zones for chess and carrom, providing a perfect balance of leisure and professional training.",
        "Equipped with the latest fitness technology, our indoor facilities cater to both team sports and individual conditioning. Whether you are aiming for gold in an intramural championship or just looking to unwind after lectures, our climate-controlled environment ensures year-round comfort and access to premium gaming infrastructure."
      ],
      img: "/home/indoor.jpg"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      {sportsData.map((item, index) => (
        <div 
          key={index}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 group"
        >
          
          {/* Image */}
          <div className={`relative h-80 w-full overflow-hidden rounded-2xl ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
            <Image 
              src={item.img} 
              alt={item.title} 
              fill 
              className="object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className={`md:col-span-2 space-y-4 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
            
            <h2 className="text-4xl font-extrabold text-black mb-6 transition-colors">
              {item.title}
            </h2>

            {item.content.map((paragraph, pIndex) => (
              <p key={pIndex} className="text-lg text-gray-600 leading-8">
                {paragraph}
              </p>
            ))}

          </div>

        </div>
      ))}
    </section>
  );
};

export default SportsSection;