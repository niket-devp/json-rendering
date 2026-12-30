import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" 
      style={{ backgroundColor: "black", color: "white" }}
    >
      <body>{children}</body>
    </html>
  );
}
