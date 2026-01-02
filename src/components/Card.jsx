
import React from 'react';

const Card = ({ children, bg = "bg-slate-900" }) => {
  return (
    <div className={`${bg} p-6 sm:p-8 rounded-2xl shadow-2xl transition-all duration-500 hover:shadow-cyan-500/10 border border-slate-800/50 backdrop-blur-sm`}>
      {children}
    </div>
  );
};

export default Card;