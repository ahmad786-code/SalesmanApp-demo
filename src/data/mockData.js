export const salesman = {
  name: 'Bilal Ahmed',
  route: 'Raja Bazaar - Saddar',
  target: 180000,
  salesToday: 84250,
  recoveryToday: 46500,
  visitsToday: 18,
  pendingVisits: 7,
};

export const shops = [
  {
    id: 1,
    name: 'Al Noor Cosmetics',
    owner: 'Imran',
    area: 'Raja Bazaar',
    phone: '0300-1234567',
    outstanding: 38500,
    lastOrder: '2 days ago',
    status: 'High priority',
  },
  {
    id: 2,
    name: 'Beauty Corner Wholesale',
    owner: 'Shahid',
    area: 'Saddar',
    phone: '0312-8822110',
    outstanding: 14500,
    lastOrder: 'Yesterday',
    status: 'Regular',
  },
  {
    id: 3,
    name: 'Makkah General Store',
    owner: 'Usman',
    area: 'Commercial Market',
    phone: '0333-9001122',
    outstanding: 0,
    lastOrder: '5 days ago',
    status: 'Clear',
  },
  {
    id: 4,
    name: 'Sana Cosmetics Point',
    owner: 'Kamran',
    area: 'Tench Bhatta',
    phone: '0345-7878989',
    outstanding: 71000,
    lastOrder: '10 days ago',
    status: 'Recovery due',
  },
];

export const products = [
  { id: 101, sku: 'LIP-RED-01', name: 'Matte Lipstick - Red', category: 'Lipstick', stock: 280, price: 420, scheme: '12+1' },
  { id: 102, sku: 'FACE-CR-50', name: 'Face Cream 50ml', category: 'Skin Care', stock: 180, price: 350, scheme: '10+1' },
  { id: 103, sku: 'KAJ-BLK-02', name: 'Kajal Black', category: 'Eye Makeup', stock: 540, price: 170, scheme: 'No scheme' },
  { id: 104, sku: 'FOUND-30ML', name: 'Foundation 30ml', category: 'Face Makeup', stock: 96, price: 760, scheme: '6+1' },
  { id: 105, sku: 'NAIL-PINK', name: 'Nail Polish Pink', category: 'Nails', stock: 330, price: 180, scheme: '24+2' },
];

export const orders = [
  { id: 'ORD-2401', salesman: 'Bilal Ahmed', shop: 'Al Noor Cosmetics', area: 'Raja Bazaar', amount: 18500, status: 'Pending approval', time: '10:15 AM' },
  { id: 'ORD-2402', salesman: 'Fahad Khan', shop: 'Sana Cosmetics Point', area: 'Tench Bhatta', amount: 34200, status: 'Packed', time: '11:20 AM' },
  { id: 'ORD-2403', salesman: 'Ali Raza', shop: 'Beauty Corner Wholesale', area: 'Saddar', amount: 12650, status: 'Delivered', time: '12:05 PM' },
  { id: 'ORD-2404', salesman: 'Bilal Ahmed', shop: 'Makkah General Store', area: 'Commercial Market', amount: 8900, status: 'Pending approval', time: '01:15 PM' },
];

export const team = [
  { name: 'Bilal Ahmed', route: 'Raja Bazaar', visits: 18, orders: 9, recovery: 46500, sales: 84250, target: 180000 },
  { name: 'Fahad Khan', route: 'Tench Bhatta', visits: 15, orders: 7, recovery: 31500, sales: 71200, target: 150000 },
  { name: 'Ali Raza', route: 'Saddar', visits: 20, orders: 11, recovery: 54000, sales: 98200, target: 200000 },
  { name: 'Hassan Noor', route: 'Commercial Market', visits: 12, orders: 4, recovery: 19000, sales: 42500, target: 120000 },
];

export const recoveries = [
  { id: 'REC-101', shop: 'Al Noor Cosmetics', salesman: 'Bilal Ahmed', amount: 20000, method: 'Cash', status: 'Submitted' },
  { id: 'REC-102', shop: 'Beauty Corner Wholesale', salesman: 'Ali Raza', amount: 14500, method: 'Bank', status: 'Verified' },
  { id: 'REC-103', shop: 'Sana Cosmetics Point', salesman: 'Fahad Khan', amount: 12000, method: 'Cash', status: 'Pending verification' },
];
