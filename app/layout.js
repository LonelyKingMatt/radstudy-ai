import "./globals.css";

export const metadata = {
  title: "RadStudy AI — Your AI-Powered Radiology Study Partner",
  description: "Pass your ARRT® exam with AI-powered study tools. Smart practice questions, an AI tutor that explains concepts in plain English, and personalized weak-spot targeting. Built by a rad tech student, for rad tech students.",
  keywords: "radiology, ARRT exam, radiography, study tool, AI tutor, rad tech, X-ray, medical imaging, exam prep",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
