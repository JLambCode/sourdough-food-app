# Sourdough Food App - Portfolio Showcase

> **Note:** This is a portfolio demonstration project. External integrations (email, payment processing) are stubbed out for security and demonstration purposes.

## Overview

A React TypeScript web application for ordering sourdough food items. This project demonstrates modern web development practices including component architecture, state management, and external API integration patterns.

## Features

- 🍞 Browse sourdough food items with images and descriptions
- 🛒 Shopping cart functionality with add/remove items
- 💳 Payment processing interface (Venmo integration demo)
- 📧 Order confirmation emails (stubbed for demo)
- 📱 Responsive design
- 🎨 Clean, user-friendly interface

## Tech Stack

- **React** 19.0.0 - UI framework
- **TypeScript** 4.1.2 - Type safety and better developer experience
- **React Scripts** 5.0.1 - Build tooling
- **Axios** - HTTP client for API requests
- **Nodemailer** - Email service integration (demo)

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

The app will run on `http://localhost:3000`

## Project Structure

```
sourdough-food-app/
├── public/
│   └── index.html          # Main HTML template
├── src/
│   ├── components/
│   │   ├── Cart.tsx           # Shopping cart component
│   │   ├── CheckoutForm.tsx   # User info & delivery form
│   │   ├── FoodItem.tsx       # Individual food item card
│   │   ├── FoodList.tsx       # Grid of food items
│   │   └── VenmoPayment.tsx   # Payment interface
│   ├── pages/
│   │   └── Home.tsx           # Main landing page
│   ├── utils/
│   │   ├── emailService.ts    # Email notification utilities
│   │   └── venmoIntegration.ts # Payment processing utilities
│   ├── App.tsx                # Root component with routing
│   └── index.tsx              # Application entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Security Notes

- ✅ No credentials or API keys are stored in the repository
- ✅ Environment variables used for sensitive configuration
- ✅ This is a demonstration project - not connected to live services
- ✅ Proper `.gitignore` prevents accidental credential commits

## License

MIT License - See [LICENSE](LICENSE) file for details

## Author

**Jeremy Lamb**
- 🌐 Portfolio: [jlambdesign.tech](https://jlambdesign.tech)
- 💼 GitHub: [@JLambCode](https://github.com/JLambCode)
- 📧 Email: jeremy@jlambdesign.tech

## For Employers & Recruiters

This project demonstrates:
- Modern React development with TypeScript
- Component architecture and state management
- Integration planning for external services
- Clean code organization and documentation
- Understanding of full-stack application structure

While payment and email services are stubbed for security, the code structure demonstrates understanding of API integration patterns and best practices for handling external services.
