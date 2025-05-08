export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <body className="font-sans bg-white">
          {children}
        </body>
      </html>
    );
  }
  