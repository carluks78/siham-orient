import { Phone, MapPin, Truck, Calendar, Clock, Facebook } from 'lucide-react';
import brickImage from '../imports/brick_v.png';
import couscousImage from '../imports/couscous-1.jpeg';
import tajineImage from '../imports/Tajine-de-poulet.png';

export default function App() {

  const menuItems = [
    {
      title: "Couscous",
      description: "Semoule fine, légumes du marché, viande tendre, bouillon parfumé aux épices traditionnelles",
      price: "10 €",
      image: couscousImage
    },
    {
      title: "Tajine Poulet Citron",
      description: "Poulet moelleux, citron confit et olives vertes, safran et curcuma",
      price: "10 €",
      image: tajineImage
    },
    {
      title: "Brick Maison",
      description: "Feuille croustillante farcie, dorée à la perfection",
      price: "1 € / unité",
      image: brickImage
    },
    {
      title: "Thé à la Menthe",
      description: "Thé vert à la menthe fraîche, servi selon la tradition",
      price: "Sur demande",
      image: "https://images.unsplash.com/photo-1729684748599-2961c2bf01a5",
      dark: true
    }
  ];

  const deliveryInfo = [
    { icon: <MapPin className="w-6 h-6" />, title: "Zone", description: "10 km autour de Pacy" },
    { icon: <Truck className="w-6 h-6" />, title: "+10 km", description: "Selon commande" },
    { icon: <Calendar className="w-6 h-6" />, title: "Disponibilité", description: "Tous les jours" },
    { icon: <Clock className="w-6 h-6" />, title: "Commande", description: "24h à l'avance" }
  ];

  return (
    <div className="min-h-screen bg-[#F5F1E8] pb-28 md:pb-0">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={couscousImage} className="absolute w-full h-full object-cover scale-105 animate-[zoom_20s_linear_infinite]" />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 text-center text-white px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl mb-4 font-serif text-[#D4A574]">
            SIHAM<br />ORIENT El
          </h1>

          <p className="text-lg mb-2 animate-pulse">✦ Cuisine orientale fait maison ✦</p>
          <p className="text-lg mb-2">VIANDE HALAL</p>
          <p className="text-sm">Vendredi • Samedi • Dimanche</p>
        </div>
      </section>

      {/* TITRE */}
      <section className="py-20 text-center px-4">
        <h2 className="text-4xl font-serif text-[#D4A574] mb-4">Notre Carte</h2>
        <p className="text-gray-600">Des plats authentiques préparés avec tradition</p>
      </section>

      {/* MENU */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`group rounded-2xl overflow-hidden shadow-lg transition-all duration-500 
              hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(0,0,0,0.35)] hover:rotate-[0.3deg]
              ${item.dark ? 'bg-[#3E2723] text-white' : 'bg-white'}`}
            >

              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* overlay hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500"></div>

                {/* prix */}
                <div className="absolute top-4 right-4 bg-[#A67C52] text-white px-4 py-1 rounded-full text-sm shadow-lg">
                  {item.price}
                </div>
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl mb-2 font-serif">{item.title}</h3>
                <p className="text-sm opacity-80">{item.description}</p>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* LIVRAISON */}
      <section className="py-20 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-[#D4A574]">Commande</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {deliveryInfo.map((info, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow transition-all duration-300 
              hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]"
            >
              <div className="flex gap-4 items-center">
                <div className="bg-[#A67C52] text-white p-3 rounded-lg transition-transform duration-300 hover:rotate-6">
                  {info.icon}
                </div>
                <div>
                  <h3 className="font-serif">{info.title}</h3>
                  <p className="text-sm text-gray-600">{info.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#F5F1E8] py-12 text-center px-4 relative z-10">

        <h3 className="text-3xl mb-3 font-serif text-[#D4A574]">
          SIHAM ORIENT El
        </h3>

        <p className="text-gray-600 mb-4">
          Cuisine orientale fait maison • Viande Halal
        </p>

        <p className="text-sm text-gray-500 mb-2">
          SIRET : 10112931000013
        </p>

        <p className="text-sm text-gray-400 mb-6">
          © 2026 Siham Orient El — Tous droits réservés
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto">

          <a
            href="https://snapchat.com/t/W813Zscv"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-black py-3 rounded-full hover:scale-105 transition"
          >
            👻 Snapchat
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=100077481782056"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white py-3 rounded-full flex items-center justify-center gap-2 hover:scale-105 transition"
          >
            <Facebook size={18} /> Facebook
          </a>

        </div>
      </footer>

      {/* BOTTOM BAR ULTRA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#3E2723]/95 backdrop-blur md:hidden z-50 pointer-events-none">

        <a
          href="tel:0698913675"
          className="pointer-events-auto w-full py-4 rounded-full flex items-center justify-center gap-3 text-lg font-semibold text-white 
          bg-gradient-to-r from-[#A67C52] to-[#D4A574] shadow-xl 
          animate-pulse hover:scale-105 active:scale-95 transition"
        >
          <Phone className="w-6 h-6 animate-bounce" />
          Appeler maintenant
        </a>

      </div>

    </div>
  );
}