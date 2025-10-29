An AI-powered web application that estimates food calories from images using Gemini Vision API, with Firebase as the database and a React + TypeScript + TailwindCSS frontend.

🚀 Features

📸 Upload a meal photo and get instant calorie predictions using Gemini 2.5 Flash

🔥 Store and manage prediction results in Firebase Firestore

📅 View a real-time list of daily calorie entries and total calories

⚡ Built with Vite, React, and TailwindCSS for fast, modern UI

🧠 Tech Stack
Layer	Technology
Frontend	React + TypeScript (Vite)
Styling	Tailwind CSS
AI Model	Google Gemini 2.5 Flash (Vision)
Database	Firebase Firestore
Deployment	Vercel (for demo) / GitHub (for source)

Project structure

src/
 ┣ components/
 ┃ ┣ ImagePredictor.tsx      # Upload & analyze meal images
 ┃ ┗ EntriesList.tsx         # Display daily entries and total calories
 ┣ lib/
 ┃ ┣ firebase.ts             # Firebase configuration
 ┃ ┣ vision.ts               # Gemini Vision API integration
 ┃ ┗ file.ts                 # File conversion utilities
 ┣ App.tsx                   # Root component
 ┗ main.tsx                  # Entry point


⚙️ Setup Instructions
1. Clone the repository
git clone https://github.com/gabrielhanny/calories-tracker.git
cd calories-tracker

2. Install dependencies
npm install


3. Create a .env.local file in the project root:
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_GEMINI_API_VERSION=v1beta
VITE_GEMINI_MODEL=gemini-2.5-flash

VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

4. Run the app locally
npm run dev

5. Build for production
npm run build

🧪 How It Works

The user uploads an image of food.

The image is encoded to Base64 and sent to the Gemini Vision API.

Gemini analyzes the image and returns a JSON with estimated food, portion, and calories.

The result is displayed in the UI and can be saved to Firestore.

The EntriesList component shows daily calorie totals in real time.

📸 Demo Screenshot
/public/burgercalories.png

🧾 License

MIT © 2025 Gabriel Hanny

💬 Author

Gabriel Hanny
AI Engineer & Frontend Developer