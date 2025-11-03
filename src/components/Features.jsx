import { CardSim, Gift, Lock, Phone, Timer, User2 } from "lucide-react";
import React from "react";


const features = [
  {
    icon: <Timer className="h-20 w-20" />,
    title: "Instant Recharge",
    desc: "Get your FASTag recharged instantly with zero waiting time.",
  },
  {
    icon: <Lock className="h-15 w-15" />,
    title: "Secure Payments",
    desc: "Protected with bank-grade encryption and reliable gateways.",
  },
  {
    icon: <CardSim className="h-15 w-15" />,
    title: "Multiple Payment Options",
    desc: "Recharge via UPI, cards, wallets, or net banking with ease.",
  },
  {
    icon: <Gift className="h-15 w-15" />,
    title: "Exciting Offers",
    desc: "Enjoy cashback and exclusive discounts on your recharges.",
  },
  {
    icon: <Phone className="h-15 w-15" />,
    title: "Mobile Friendly",
    desc: "Recharge anytime, anywhere — fully optimized for mobile use.",
  },
  {
    icon: <User2 className="h-15 w-15" />,
    title: "24/7 Support",
    desc: "Our support team is available round the clock to assist you.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="bg-linear-to-br from-indigo-600 to-violet-600 text-white py-20 relative"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
       
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Why Choose LogicLead?
        </h2>
        <p className="text-indigo-100 mb-12 text-lg">
          Experience the best FASTag recharge service with cutting-edge features
        </p>

        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white/10 hover:bg-white/20 rounded-2xl p-8 flex gap-2 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
            >
              <div className=" mb-4">{f.icon}</div>
              <div>

              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-indigo-100 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
