// config.js örneği — kopyalayıp config.js olarak adlandırın ve kendi değerlerinizi girin.
window.BUDGET_CONFIG = {
  apiKey: "",                         // twelvedata.com API anahtarı (ücretsiz)
  mortgage: {
    current: { amount: 0 },           // Mevcut aylık mortgage (€)
    bridge: { amount: 0, startMonth: "2026-09", duration: 15 }
  },
  assets: [
    // Örnek:
    // {id:1, type:"Nakit", name:"Vadesiz Hesap", symbol:"", quantity:1, unitPrice:5000, currency:"EUR", lastUpdated:""},
  ],
  income: [
    // Örnek:
    // {id:1, person:"Ben", name:"Net Maaş", amount:3000},
  ],
  expenses: [
    // Örnek:
    // {id:1, category:"Fatura", name:"Elektrik", amount:80},
  ]
};
