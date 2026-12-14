export const mainNav = [
  { label: 'Shop', to: '/shop', mega: true },
  { label: 'Plant Finder', to: '/plant-finder' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
]

export const megaColumns = [
  {
    title: 'Indoor Plants',
    to: '/shop/indoor-plants',
    image: 'categories/indoor-plants',
    links: [
      { label: 'Low-light heroes', to: '/shop/indoor-plants?light=low' },
      { label: 'Pet friendly', to: '/shop/indoor-plants?pet=1' },
      { label: 'Statement trees', to: '/shop/indoor-plants?size=large' },
    ],
  },
  {
    title: 'Planters',
    to: '/shop/planters',
    image: 'categories/designer-planters',
    links: [
      { label: 'All designer planters', to: '/shop/planters' },
      { label: 'Under $40', to: '/shop/planters?max=40' },
    ],
  },
  {
    title: 'Plant Care',
    to: '/shop/plant-care',
    image: 'categories/plant-care',
    links: [
      { label: 'Tools and essentials', to: '/shop/plant-care' },
      { label: 'Care guides', to: '/journal' },
    ],
  },
  {
    title: 'Collections',
    to: '/shop/collections',
    image: 'categories/botanical-gifts',
    links: [
      { label: 'Botanical gifts', to: '/shop/collections' },
      { label: 'Find your plant', to: '/plant-finder' },
    ],
  },
]

export const footerNav = {
  shop: [
    { label: 'Shop all', to: '/shop' },
    { label: 'Indoor Plants', to: '/shop/indoor-plants' },
    { label: 'Designer Planters', to: '/shop/planters' },
    { label: 'Plant Care', to: '/shop/plant-care' },
    { label: 'Botanical Gifts', to: '/shop/collections' },
  ],
  about: [
    { label: 'Our Story', to: '/our-story' },
    { label: 'Journal', to: '/journal' },
    { label: 'Plant Finder', to: '/plant-finder' },
    { label: 'Contact', to: '/contact' },
  ],
  support: [
    { label: 'Shipping and Returns', to: '/shipping-returns' },
    { label: 'Care guides', to: '/journal' },
    { label: 'FAQ', to: '/contact#faq' },
    { label: 'Wishlist', to: '/wishlist' },
    { label: 'Your bag', to: '/cart' },
  ],
}
