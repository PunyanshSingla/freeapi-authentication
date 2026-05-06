# AuthPro – High-Aesthetic Minimalist Authentication

AuthPro is a premium, high-contrast authentication system designed with a focus on extreme minimalism and visual excellence. Built with React and integrated with real-world APIs, it delivers a sophisticated user experience that prioritizes clarity and high-end design.

![Design Preview](https://img.shields.io/badge/Design-High--Aesthetic-FF3B30)
![Minimalism](https://img.shields.io/badge/Style-Minimalist-black)
![API](https://img.shields.io/badge/API-FreeAPI.app-green)

## ✨ Key Features

- **High-Contrast Aesthetic**: A bold dark theme using `#0A0A0A` and Crimson accents (`#FF3B30`), strictly avoiding blue and violet tones.
- **Scroll-Free UI**: Meticulously designed layouts that fit perfectly within the viewport, ensuring zero vertical scrolling on standard screens.
- **Real-World API Integration**: Fully functional authentication flow powered by [FreeAPI.app](https://freeapi.app/).
- **Tactile Form Experience**: Refined input fields with embedded icons, subtle inner shadows, and sharp focus states.
- **Responsive & Lightweight**: Built with standard CSS for maximum performance and zero dependency bloat.

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (CSS Variables)

## 🛠️ API Endpoints Integrated

The application communicates with the following FreeAPI services:
- `POST /users/register`: Account creation with ADMIN role.
- `POST /users/login`: Secure session initiation via username/password.
- `GET /users/current-user`: Real-time session validation and user data fetching.
- `POST /users/logout`: Graceful session termination.

## 📦 Getting Started

### Prerequisites
- Node.js (Latest)
- pnpm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Run the development server:
   ```bash
   pnpm run dev
   ```

## 🎨 Design Philosophy

AuthPro follows a "Content-First" design philosophy. By removing unnecessary animations and decorative elements, the focus remains entirely on the user's action. The high-contrast color palette ensures maximum legibility and a professional, premium feel that stands out from typical SaaS interfaces.

---
Built with ❤️ for High-End User Experiences.
