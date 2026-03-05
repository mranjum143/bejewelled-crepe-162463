// Dashboard VIP Layout with 100 PKR Bonus Display
const Dashboard = () => {
  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      {/* Total Balance Card - Green Gradient */}
      <div className="balance-card p-6 rounded-2xl mb-6 shadow-lg">
        <h2 className="text-white text-lg opacity-80">Total Balance</h2>
        <p className="text-white text-4xl font-black">RS. 100.00</p>
      </div>

      {/* Stats Grid - 2 Columns (Small Boxes) */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-4 flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-bold">Today Ads</span>
          <p className="text-2xl font-bold text-dark-green">10</p>
        </div>
        <div className="card p-4 flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-bold">Team Size</span>
          <p className="text-2xl font-bold text-dark-green">0</p>
        </div>
        <div className="card p-4 flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-bold">Withdrawn</span>
          <p className="text-2xl font-bold text-red-500">0</p>
        </div>
        <div className="card p-4 flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-bold">Plan</span>
          <p className="text-sm font-bold text-gold">FREE</p>
        </div>
      </div>

      {/* Action Buttons - Golden Style */}
      <div className="mt-8 space-y-4">
        <button className="w-full p-4 btn text-lg">Watch Ads (Earn Money)</button>
        <button className="w-full p-4 btn text-lg">Deposit Funds</button>
      </div>
    </div>
  );
};
