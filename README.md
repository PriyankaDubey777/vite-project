# Contentstack CMS Website

A modern, dynamic website built with **React 19**, **Vite**, and **Contentstack** headless CMS, featuring multi-page routing with React Router.

## 🚀 Features

- ✅ **Headless CMS Integration** - Dynamic content from Contentstack
- ✅ **Multi-Page Routing** - React Router v6 for seamless navigation
- ✅ **Responsive Design** - Mobile-first, fully responsive layout
- ✅ **Modern UI** - Dark theme with purple accents (#a993ff)
- ✅ **Dynamic Components** - Hero banners, sections, logos from CMS
- ✅ **Contact Form** - Functional contact form with validation
- ✅ **404 Page** - Custom error page for undefined routes
- ✅ **SEO Ready** - Configured for Vercel and Netlify deployment

## 📁 Project Structure

```
vite-project/
├── src/
│   ├── pages/              # Route pages
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   ├── Resources.jsx
│   │   ├── Company.jsx
│   │   ├── Contact.jsx
│   │   ├── NotFound.jsx
│   │   └── DynamicPage.jsx
│   ├── components/
│   │   └── ScrollToTop.jsx
│   ├── App.jsx             # Router configuration
│   ├── Header.jsx          # Dynamic header from CMS
│   ├── Footer.jsx          # Dynamic footer from CMS
│   └── HomePage.jsx        # Homepage content
├── Style/                  # CSS stylesheets
└── public/                 # Static assets
```

## 🛠️ Tech Stack

- **React 19.1.1** - UI framework
- **Vite 7.1.7** - Build tool
- **React Router 6.26.0** - Client-side routing
- **Contentstack 3.26.2** - Headless CMS
- **ESLint** - Code linting

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. Clone the repository:
```bash
git clone https://github.com/PriyankaDubey777/vite-project.git
cd vite-project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (create `.env` file):
```env
VITE_CONTENTSTACK_API_KEY=your_api_key
VITE_CONTENTSTACK_DELIVERY_TOKEN=your_delivery_token
VITE_CONTENTSTACK_ENVIRONMENT=your_environment
```

4. Start development server:
```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🗺️ Routes

| Path | Description |
|------|-------------|
| `/` | Homepage with hero, logos, sections |
| `/about` | About us page |
| `/products` | Products showcase |
| `/resources` | Resources center |
| `/company` | Company information |
| `/contact` | Contact form |
| `*` | 404 error page |

See [ROUTING.md](./ROUTING.md) for detailed routing documentation.

## 🎨 Styling

- **Color Scheme**: Dark theme (#080707, #1a1824)
- **Accent Color**: Purple (#a993ff)
- **Text Colors**: White (#ffffff), Light Gray (#b8b3c1)
- **Responsive Breakpoints**: 1200px, 768px, 480px

## 🌐 Deployment

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

Both platforms are pre-configured with SPA routing support.

## 📚 Documentation

- [Routing Guide](./ROUTING.md) - Complete routing documentation
- [Contentstack Docs](https://www.contentstack.com/docs/) - CMS documentation
- [React Router Docs](https://reactrouter.com/) - Routing library docs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🔗 Links

- **Live Site**: [vite-project-h77u.vercel.app](https://vite-project-h77u.vercel.app)
- **Repository**: [github.com/PriyankaDubey777/vite-project](https://github.com/PriyankaDubey777/vite-project)

---

Built with ❤️ using React, Vite, and Contentstack
