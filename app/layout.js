import "./globals.css"

export const metadata = {
  title: "ИТД+ Социальная сеть",
  description: "ИТД+ v2.5.0",
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
