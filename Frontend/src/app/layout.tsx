import type { Metadata } from "next";
import { Poppins, Prompt } from "next/font/google";
import Providers from "@/providers";
import StyledComponentsRegistry from "@/lib/styled-components.registry";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const prompt = Prompt({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-prompt",
});

export const metadata: Metadata = {
  title: "To do List",
  description: "Gerencie suas tarefas de forma eficiente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${poppins.variable} ${prompt.variable}`}>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
