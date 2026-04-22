"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    // useEffect only runs on the client, so now we can safely show the UI
    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-full flex items-center justify-center gap-2 rounded-xl text-muted-foreground hover:text-foreground"
        >
            {theme === "dark" ? (
                <>
                    <Sun className="h-[1.2rem] w-[1.2rem] transition-all" />
                    <span>Light Mode</span>
                </>
            ) : (
                <>
                    <Moon className="h-[1.2rem] w-[1.2rem] transition-all" />
                    <span>Dark Mode</span>
                </>
            )}
        </Button>
    );
}
