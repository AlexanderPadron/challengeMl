export const formatCurrency = (amount: number, currency: string = 'ARS'): string => {
  const formatter = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  
  return formatter.format(amount);
};

export const formatInstallments = (total: number, installments: number = 12): string => {
  const amountPerInstallment = Math.round(total / installments);
  return `${installments} cuotas de ${formatCurrency(amountPerInstallment)}`;
};
