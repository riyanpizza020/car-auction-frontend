// Indian number formatting (e.g. 1,00,000 instead of 100,000)
export const formatPrice = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) return '₹0';
  return '₹' + Number(amount).toLocaleString('en-IN');
};
