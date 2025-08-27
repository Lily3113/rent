import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis } from 'recharts';
import './Income.css';

const Income = () => {
  const data = [
    { name: 'Ju', income: 4200 },
    { name: 'Au', income: 1500 },
    { name: 'Se', income: 3000 },
    { name: 'Oc', income: 2800 },
    { name: 'No', income: 1500 },
    { name: 'De', income: 800 },
  ];

  return (
    <div className="income-container">
      <h2 className="income-heading">Income</h2>
      <p className="last-30-days">
        Last <span>30 days</span>
      </p>
      <h3 className="income-value">$2,260</h3>
      <div className="income-graph-container">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <Bar dataKey="income" fill="#ffcc81" barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="transactions-header">
        <h3 className="transactions-heading">Your transactions (3)</h3>
        <p className="last-30-days">
          Last <span>30 days</span>
        </p>
      </div>
      <div className="transactions-list">
        <div className="transaction-card">
          <p className="transaction-amount">$720</p>
          <p className="transaction-date">1/12/22</p>
        </div>
        <div className="transaction-card">
          <p className="transaction-amount">$560</p>
          <p className="transaction-date">10/11/22</p>
        </div>
        <div className="transaction-card">
          <p className="transaction-amount">$980</p>
          <p className="transaction-date">23/11/22</p>
        </div>
      </div>
    </div>
  );
};

export default Income;