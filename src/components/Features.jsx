import React from 'react';

const Features = () => {
  const cardPlaceholders = [
    { id: 1, name: 'card-1' },
    { id: 2, name: 'card-2' },
    { id: 3, name: 'card-3' },
    { id: 4, name: 'card-4' },
    { id: 5, name: 'card-5' },
    { id: 6, name: 'card-6' },
  ];

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardPlaceholders.map((card) => (
            <div
              key={card.id}
              className="relative aspect-[4/3] rounded-lg overflow-hidden group"
            >
              {/* Placeholder background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black border border-red-500/20 rounded-lg">
                {/* Card image placeholder - you can replace the src with your card images */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-gray-600 text-sm font-mono mb-2">
                      [ CARD PLACEHOLDER {card.id} ]
                    </div>
                    <div className="text-gray-700 text-xs">
                      Replace with card image
                    </div>
                  </div>
                </div>
                
                {/* Uncomment below and add your card images */}
                {/* <img 
                  src={`/cards/${card.name}.png`} 
                  alt={`Feature ${card.id}`}
                  className="w-full h-full object-cover"
                /> */}
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/10 transition-all duration-300 rounded-lg" />
              
              {/* Border glow on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-red-500/50 rounded-lg transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
