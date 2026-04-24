import { FaLock, FaCheckCircle } from "react-icons/fa";

const SubscriptionModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const plans = [
    {
      name: "Starter",
      price: "200",
      applies: "350",
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "Professional",
      price: "500",
      applies: "800",
      color: "from-indigo-600 to-purple-700",
      popular: true,
    },
    {
      name: "Ultimate",
      price: "1000",
      applies: "Unlimited",
      color: "from-slate-800 to-black",
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-slate-100 transform animate-in zoom-in-95 duration-300">
        <div className="p-8 text-center bg-slate-50 border-b border-slate-100">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
            <FaLock className="text-2xl" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Unlock Auto Apply AI
          </h2>
          <p className="text-slate-500 mt-2 font-medium">
            Choose a plan to start automating your applications.
          </p>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-6 rounded-2xl border-2 transition-all hover:scale-[1.02] ${plan.popular ? "border-blue-500 bg-blue-50/30" : "border-slate-100 bg-white"}`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Best Value
                </span>
              )}
              <h3 className="text-lg font-bold text-slate-800">{plan.name}</h3>
              <div className="my-4 flex items-baseline">
                <span className="text-4xl font-black text-slate-900">
                  ₹{plan.price}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm text-slate-700 font-semibold">
                  <FaCheckCircle className="text-blue-500 mr-2 flex-shrink-0" />{" "}
                  {plan.applies} Auto Applies
                </li>
                <li className="flex items-center text-sm text-slate-500">
                  <FaCheckCircle className="text-blue-500 mr-2 flex-shrink-0" />{" "}
                  AI Resume Matching
                </li>
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r ${plan.color} shadow-lg active:scale-95 transition-transform`}
              >
                Upgrade Now
              </button>
            </div>
          ))}
        </div>
        <div className="p-4 bg-slate-50 flex justify-center border-t border-slate-100">
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-sm font-bold transition-colors"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
