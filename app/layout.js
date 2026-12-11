import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import QueryClientProviderClient from "@/provider/query-client-provider";

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"]
})


export const metadata = {
  title: "Todo App",
  description: "Your daily task todo",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.className} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QueryClientProviderClient>
          {children}
          <Toaster position="top-center" richColors />
        </QueryClientProviderClient>
      </body>
    </html>
  );
}
