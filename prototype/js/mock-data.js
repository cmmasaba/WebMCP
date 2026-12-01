/**
 * Mock data for WebMCP prototype — used as fallback when backend is unavailable.
 */
const MOCK_DATA = {
  search_products: {
    default: [
      { title: 'Winterjacke Herren', price: 'CHF 129.90', imageUrl: 'https://placehold.co/300x400?text=Winterjacke', productUrl: '/p/winterjacke-herren', sku: 'WJ-001' },
      { title: 'Wanderschuhe Damen', price: 'CHF 89.90', imageUrl: 'https://placehold.co/300x400?text=Wanderschuhe', productUrl: '/p/wanderschuhe-damen', sku: 'WS-002' },
      { title: 'Regenjacke Kinder', price: 'CHF 49.90', imageUrl: 'https://placehold.co/300x400?text=Regenjacke', productUrl: '/p/regenjacke-kinder', sku: 'RJ-003' },
      { title: 'Laufschuhe Sport', price: 'CHF 119.00', imageUrl: 'https://placehold.co/300x400?text=Laufschuhe', productUrl: '/p/laufschuhe-sport', sku: 'LS-004' },
      { title: 'Gartenmöbel Set', price: 'CHF 299.00', imageUrl: 'https://placehold.co/300x400?text=Gartenm%C3%B6bel', productUrl: '/p/gartenmoebel-set', sku: 'GM-005' },
    ],
  },

  list_categories: [
    { id: 'damen', name: 'Damen', url: '/c/damen', children: [
      { id: 'damen-schuhe', name: 'Schuhe', url: '/c/damen/schuhe', children: [] },
      { id: 'damen-jacken', name: 'Jacken', url: '/c/damen/jacken', children: [] },
    ]},
    { id: 'herren', name: 'Herren', url: '/c/herren', children: [
      { id: 'herren-schuhe', name: 'Schuhe', url: '/c/herren/schuhe', children: [] },
      { id: 'herren-jacken', name: 'Jacken', url: '/c/herren/jacken', children: [] },
    ]},
    { id: 'kinder', name: 'Kinder', url: '/c/kinder', children: [] },
    { id: 'garten', name: 'Garten & Freizeit', url: '/c/garten', children: [] },
    { id: 'haushalt', name: 'Haushalt', url: '/c/haushalt', children: [] },
  ],

  browse_category: [
    { title: 'Sneaker Classic', price: 'CHF 79.90', imageUrl: 'https://placehold.co/300x400?text=Sneaker', productUrl: '/p/sneaker-classic', sku: 'SC-101' },
    { title: 'Stiefel Leder', price: 'CHF 149.90', imageUrl: 'https://placehold.co/300x400?text=Stiefel', productUrl: '/p/stiefel-leder', sku: 'SL-102' },
    { title: 'Sandalen Sommer', price: 'CHF 59.90', imageUrl: 'https://placehold.co/300x400?text=Sandalen', productUrl: '/p/sandalen-sommer', sku: 'SS-103' },
  ],

  get_promoted_banners: [
    { title: 'Summer Sale – bis zu 50% Rabatt', imageUrl: 'https://placehold.co/800x300?text=Summer+Sale', link: '/sale', filterQuery: 'sale' },
    { title: 'Neue Kollektion Herbst/Winter', imageUrl: 'https://placehold.co/800x300?text=Neue+Kollektion', link: '/new', filterQuery: 'new-arrival' },
    { title: 'Gratis Versand ab CHF 75', imageUrl: 'https://placehold.co/800x300?text=Gratis+Versand', link: '/shipping', filterQuery: '' },
  ],

  get_navigation_links: [
    { name: 'Customer Service', url: 'https://www.example-shop.com/kundenservice', type: 'customer_service' },
    { name: 'My Account', url: 'https://www.example-shop.com/customer/account', type: 'account' },
    { name: 'Login', url: 'https://www.example-shop.com/customer/account/login', type: 'account' },
    { name: 'Shopping Basket', url: 'https://www.example-shop.com/checkout/cart', type: 'shopping' },
    { name: 'Jobs', url: 'https://www.example-shop.com/jobs', type: 'info' },
    { name: 'Language: Deutsch', url: 'https://www.example-shop.com/?___store=de', type: 'language' },
    { name: 'Language: Français', url: 'https://www.example-shop.com/?___store=fr', type: 'language' },
  ],

  get_product_details: {
    sku: 'WJ-001',
    title: 'Winterjacke Herren – Wasserdicht & Warm',
    description: 'Hochwertige Winterjacke mit Daunen-Isolation und wasserdichter Aussenhülle. Perfekt für kalte Wintertage. Atmungsaktiv und winddicht mit verstellbarer Kapuze.',
    price: 'CHF 129.90',
    currency: 'CHF',
    availability: 'In Stock',
    imageUrl: 'https://placehold.co/600x800?text=Winterjacke+Detail',
    productUrl: '/p/winterjacke-herren',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Schwarz', 'Navy', 'Dunkelgrün'],
  },
};

/**
 * Returns mock data for a given tool.
 */
function getMockResult(toolName, params) {
  let data = MOCK_DATA[toolName];

  if (toolName === 'search_products') {
    data = data.default;
  }

  if (!data) {
    data = { message: `No mock data available for tool "${toolName}"` };
  }

  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
  };
}
