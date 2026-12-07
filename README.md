# 🪁 Daniyal Kite Shop

A premium, responsive website for a kite (patang) shop in Karachi, Pakistan. Customers can browse products, filter by category and place orders directly on WhatsApp.

**Live Demo:** [daniyal-kite-shop.vercel.app](https://daniyal-kite-shop.vercel.app)

---

## Features

- Sticky navigation bar with a mobile hamburger menu
- Hero section with a floating kite illustration and call-to-action buttons
- Product grid with category filters (All, Patang, Dor, Accessories)
- One-click "Order on WhatsApp" with a pre-filled message for each product
- Why Choose Us, Gallery, Customer Reviews and Contact sections
- Floating WhatsApp button for quick access
- Smooth scrolling and scroll-reveal animations
- Fully responsive design for mobile, tablet and desktop

## Tech Stack

| Technology | Usage |
| --- | --- |
| HTML5 | Page structure |
| CSS3 | Styling, layout and animations |
| JavaScript (Vanilla) | Product rendering, filters, menu and WhatsApp links |
| Vercel | Hosting and deployment |

## Project Structure

```
daniyal-kite-shop/
├── index.html    # Page structure and content
├── style.css     # Styles and responsive layout
├── script.js     # Products data and interactivity
└── README.md     # Project documentation
```

## Getting Started

No installation or build step is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/daniyalahmad700/daniyal-kite-shop.git
   ```
2. Open the project folder:
   ```bash
   cd daniyal-kite-shop
   ```
3. Open `index.html` in your browser.

## Customization

- **WhatsApp number:** change the `WHATSAPP_NUMBER` constant at the top of `script.js`.
- **Products and prices:** edit the products array in `script.js`.
- **Shop address and timings:** update the Contact section in `index.html`.

## Deployment

The site is deployed on Vercel. To deploy your own copy:

```bash
npm install -g vercel
vercel login
vercel --prod
```

## Author

**Daniyal Ahmad**
Web Developer, Karachi, Pakistan

---

*This is a demo project. Prices and contact details are sample data.*

