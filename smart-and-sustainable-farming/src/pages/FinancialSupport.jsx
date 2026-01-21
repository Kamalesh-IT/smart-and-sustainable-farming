import React, { useState } from 'react';

const FinancialSupport = () => {
  const [loanAmount, setLoanAmount] = useState(100000);
  const [interestRate, setInterestRate] = useState(7);
  const [duration, setDuration] = useState(12);

  const calculateEMI = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate) / 12 / 100;
    const months = parseFloat(duration);
    
    const emi = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;
    
    return {
      emi: emi.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      totalInterest: totalInterest.toFixed(2)
    };
  };

  const result = calculateEMI();

  const loans = [
    { name: 'Kisan Credit Card', icon: '💳', amount: 'Up to ₹3 lakh', interest: '7%', tenure: 'Flexible' },
    { name: 'Agricultural Term Loan', icon: '🏦', amount: 'Up to ₹50 lakh', interest: '8-10%', tenure: '5-7 years' },
    { name: 'Crop Loan', icon: '🌾', amount: 'Based on crop', interest: '7-9%', tenure: '6-12 months' },
    { name: 'Dairy Loan', icon: '🐄', amount: 'Up to ₹10 lakh', interest: '9-11%', tenure: '3-5 years' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">💰 Financial Support</h1>
          <p className="text-lg text-gray-600">Loans, Insurance, and EMI Calculator</p>
        </div>

        {/* EMI Calculator */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-xl p-8 text-white mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">🧮 Loan EMI Calculator</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Loan Amount: ₹{loanAmount}</label>
                <input type="range" min="10000" max="5000000" step="10000" value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)} className="w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Interest Rate: {interestRate}%</label>
                <input type="range" min="5" max="15" step="0.5" value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)} className="w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Duration: {duration} months</label>
                <input type="range" min="6" max="84" step="6" value={duration}
                  onChange={(e) => setDuration(e.target.value)} className="w-full" />
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">Your EMI Details</h3>
              <div className="space-y-4">
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm mb-1">Monthly EMI</p>
                  <p className="text-3xl font-bold">₹{result.emi}</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm mb-1">Total Interest</p>
                  <p className="text-2xl font-bold">₹{result.totalInterest}</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm mb-1">Total Payable</p>
                  <p className="text-2xl font-bold">₹{result.totalAmount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loan Options */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Agricultural Loans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loans.map((loan, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-6">
                <div className="text-5xl mb-4 text-center">{loan.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{loan.name}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><strong>Amount:</strong> {loan.amount}</p>
                  <p><strong>Interest:</strong> {loan.interest}</p>
                  <p><strong>Tenure:</strong> {loan.tenure}</p>
                </div>
                <button className="w-full mt-4 bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialSupport;
