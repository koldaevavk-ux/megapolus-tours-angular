# Megapolus Tours - Angular Personal Cabinet

Modern Angular 21 application with Material Design 3 for Megapolus Tours travel agency client portal.

## 🌐 Live Demo

**Production URL**: https://megapolus-tours-angular.pages.dev  
**Latest Deployment**: https://5424a338.megapolus-tours-angular.pages.dev  
**GitHub Repository**: https://github.com/koldaevavk-ux/megapolus-tours-angular

## ✨ Features

### Implemented
- ✅ **Material Design 3** with custom Megapolus brand colors (Teal + Yellow)
- ✅ **Navigation Rail** - MD3 side navigation with icons
- ✅ **Authentication** - Login page with form validation
- ✅ **Dashboard** - Overview with statistics and active tours
- ✅ **Tours List** - All tours with Filled Cards, tabs, and filters
- ✅ **Reactive State** - Using Angular Signals
- ✅ **Theme Switcher** - Light/Dark mode support
- ✅ **Responsive Design** - Mobile, tablet, and desktop layouts
- ✅ **Lazy Loading** - All feature modules are lazy-loaded
- ✅ **TypeScript Strict Mode** - Full type safety

### In Development
- ⏳ Tour Detail Page
- ⏳ Profile Page with forms
- ⏳ Documents Page with PDF viewer
- ⏳ Chat with manager
- ⏳ Notifications center

## 🛠 Tech Stack

- **Angular**: v21.2.0 (Standalone Components)
- **Angular Material**: v21.2.0 (Material Design 3)
- **TypeScript**: v5.9.2
- **Signals**: For reactive state management
- **SCSS**: For styling
- **Vite**: Build tool
- **Cloudflare Pages**: Hosting

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── services/        # DataService, AuthService, ThemeService
│   │   ├── guards/          # AuthGuard
│   │   └── models/          # TypeScript interfaces
│   ├── features/
│   │   ├── auth/            # Login, Register
│   │   ├── dashboard/       # Dashboard with stats
│   │   ├── tours/           # Tours list and details
│   │   ├── profile/         # User profile
│   │   ├── documents/       # Documents management
│   │   ├── messages/        # Chat with manager
│   │   └── notifications/   # Notifications center
│   ├── shared/              # Reusable components
│   ├── app.ts               # Main component
│   └── app.routes.ts        # Routing configuration
├── styles.scss              # MD3 theme configuration
└── index.html
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 10+

### Installation

```bash
# Clone repository
git clone https://github.com/koldaevavk-ux/megapolus-tours-angular.git
cd megapolus-tours-angular

# Install dependencies
npm install

# Run development server
npm start

# Build for production
npm run build

# Deploy to Cloudflare Pages
npx wrangler pages deploy dist/megapolus-tours-angular/browser --project-name megapolus-tours-angular
```

## 🎨 Material Design 3 Theme

Custom theme with Megapolus Tours brand colors:
- **Primary**: Cyan palette (Teal #00A99D)
- **Tertiary**: Yellow palette (Yellow #FDB913)
- **Light/Dark modes**: Full support with smooth transitions

## 📊 Mock Data

The application includes realistic mock data for:
- **4 Tours**: Dubai (UAE), Maldives, Bali (Indonesia), Sochi (Russia)
- **7 Documents**: Contracts, vouchers, insurance policies, memos
- **6 Messages**: Chat conversation with manager
- **4 Notifications**: Various notification types

## 🔐 Authentication

Mock authentication is implemented. Use any email/password to login.

## 🌍 Deployment

### Cloudflare Pages

```bash
# Build
npm run build

# Deploy
npx wrangler pages deploy dist/megapolus-tours-angular/browser --project-name megapolus-tours-angular
```

## 📝 Development Best Practices

- **Standalone Components** - Using Angular's latest architecture
- **Signals** - Reactive state management
- **Lazy Loading** - All routes are lazy-loaded
- **Type Safety** - Full TypeScript strict mode
- **Material Design 3** - Following latest design guidelines
- **Responsive** - Mobile-first approach

## 🎯 Next Steps

1. Complete remaining components (Tour Detail, Profile, Documents, Chat, Notifications)
2. Add FAB, Snackbar, and Dialog components
3. Integrate with Bitrix24 backend API
4. Add payment integration
5. Implement real authentication

## 📄 License

Proprietary © 2026 Megapolus Tours. All rights reserved.

## 👨‍💻 Author

Developed for Megapolus Tours by Russky Express travel agency holding.
