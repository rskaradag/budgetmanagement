// Template — copy this file to config.js and fill in your own values.
// config.js is gitignored and never committed to the repository.
window.BUDGET_CONFIG = {
  apiKey: "",                          // Free Twelve Data API key (twelvedata.com)
  mortgage: {
    current: { amount: 0 },            // Current monthly mortgage payment (€)
    bridge:  { amount: 0, startMonth: "2026-09", duration: 15 }
  },
  assets: [
    // Examples:
    // { id:1, type:"Cash",   name:"Savings Account", symbol:"",     quantity:1,    unitPrice:5000,  purchasePrice:5000,  currency:"EUR" },
    // { id:2, type:"Gold",   name:"Gold",             symbol:"",     quantity:10,   unitPrice:3200,  purchasePrice:3000,  currency:"TRY" },
    // { id:3, type:"Silver", name:"Silver",           symbol:"GMS",  quantity:50,   unitPrice:100,   purchasePrice:90,    currency:"TRY" },
    // { id:4, type:"Fund",   name:"PHE Fund",         symbol:"PHE",  quantity:1000, unitPrice:3.5,   purchasePrice:3.5,   currency:"TRY" },
    // { id:5, type:"Stock",  name:"ASML",             symbol:"ASML.AS", quantity:5, unitPrice:700,   purchasePrice:650,   currency:"EUR" },
  ],
  income: [
    // { id:1, person:"Me",     name:"Net Salary", amount:3000 },
    // { id:2, person:"Spouse", name:"Net Salary", amount:2000 },
  ],
  expenses: [
    // { id:1, category:"Utility",   name:"Electricity", amount:80  },
    // { id:2, category:"Grocery",   name:"Grocery",     amount:600 },
    // { id:3, category:"Insurance", name:"Health",      amount:200 },
    // { id:4, category:"Transport", name:"Fuel",        amount:100 },
    // { id:5, category:"Other",     name:"Personal Loan", amount:300 },
  ]
};
