import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "LearnForge - Elite AI Learning",
    description: "Create AI-generated quiz questions from your study materials",
    authors: [
        {
            name: "Sarthak Sharma",
            url: "https://github.com/23f3004414",
        },
    ],
    icons: {
        icon: "/study-sets-logo.png",
        apple: "/study-sets-logo.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${inter.className} bg-background text-foreground`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <div className="flex h-screen">
                        <Sidebar />
                        <main className="flex-1 overflow-auto p-6 bg-background">
                            {children}
                            <Toaster position="bottom-right" />
                        </main>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
