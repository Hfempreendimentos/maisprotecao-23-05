import React from 'react';

const clients = [
  {
    name: "Cliente 1",
    logo: "https://i.ibb.co/FbqMnbk6/1.png",
  },
  {
    name: "Cliente 2",
    logo: "https://i.ibb.co/qQTgdLz/2.png",
  },
  {
    name: "Cliente 3",
    logo: "https://i.ibb.co/Z6hTqJPS/3.png",
  },
];

const Clients = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#006f5c] mb-4">
            Alguns de nossos clientes
          </h2>
          <div className="w-24 h-1 bg-[#16b79b] mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 transition-all duration-300"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="h-16 md:h-24 w-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
