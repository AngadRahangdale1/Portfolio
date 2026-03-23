# Angad Portfolio

Personal portfolio website built with React + Vite.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- EmailJS (`emailjs-com`)

## Folder Structure

```text
Portfolio/
├─ public/
├─ src/
│  ├─ assets/
│  ├─ components/
│  │  ├─ AboutNavItem.jsx
│  │  ├─ CertificatesNavItem.jsx
│  │  ├─ ContactNavItem.jsx
│  │  ├─ HomeNavItem.jsx
│  │  ├─ JourneyNavItem.jsx
│  │  ├─ ProjectsNavItem.jsx
│  │  └─ SkillsNavItem.jsx
│  ├─ lib/
│  │  └─ Cludinary.js
│  ├─ App.css
│  ├─ App.jsx
│  ├─ Form.jsx
│  ├─ index.css
│  └─ main.jsx
├─ eslint.config.js
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md
```

## Getting Started

1. Install dependencies:

	```bash
	npm install
	```

2. Run development server:

	```bash
	npm run dev
	```

3. Build for production:

	```bash
	npm run build
	```

## EmailJS Setup (Optional)

Create a `.env` file in the project root and add:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If these are not provided, the app uses fallback values in `src/Form.jsx`.
