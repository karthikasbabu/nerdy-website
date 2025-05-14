
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="root-layout">
        <div className="page-layout">{children}</div>
      </body>
    </html>
  );
}
