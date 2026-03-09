export const formatNumber = (val: number) => {
  return Intl.NumberFormat('en-US').format(val);
};

export const capitalize = (text: String) =>
  text.charAt(0).toUpperCase() + text.slice(1);
