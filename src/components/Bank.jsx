import React from "react";

const banks = [
  { code: "SBI", name: "State Bank of India" },
  { code: "HDFC", name: "HDFC Bank" },
  { code: "ICICI", name: "ICICI Bank" },
  { code: "AXIS", name: "Axis Bank" },
  { code: "IDFC", name: "IDFC FIRST Bank" },
  { code: "BOB", name: "Bank of Baroda" },
  { code: "IND", name: "IndusInd Bank" },
  { code: "KOTAK", name: "Kotak Mahindra" },
  { code: "FED", name: "Federal Bank" },
  { code: "PAYTM", name: "Paytm Payments" },
  { code: "AIRTEL", name: "Airtel Payments" },
  { code: "AU", name: "AU Small Finance" },
];

const Banks = () => {
  return (
    <section id="banks" className="py-20 bg-gray-50 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-600 mb-3">
          Supported Bank Partners
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          We partner with all major banks to provide seamless FASTag recharge services.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {banks.map((bank, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md hover:shadow-xl border border-gray-100 p-6 flex flex-col items-center justify-center hover:-translate-y-1 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold mb-3">
                {bank.code}
              </div>
              <p className="font-medium text-gray-700 text-sm">{bank.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banks;
