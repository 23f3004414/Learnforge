"use client";

import { ArrowRight, Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";
import { DashboardHeader, StatsBar } from "@/components/ui-enhanced";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";

export default function Home() {
    const router = useRouter();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const dainServiceUrl =
        "https://tunnel.dain-local.com/ArSKcDC6EBmHQTm4bFdTHnJqodeKkP1Yh5L9dwhDAXUE";

    const copyToClipboard = async () => {
        await navigator.clipboard.writeText(dainServiceUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const createNewStudySet = async () => {
        // Instead of creating an empty study set immediately, navigate to the create page
        router.push(`/create-study-set`);
    };

    return (
        <div className="flex flex-col h-full overflow-y-auto">
            <DashboardHeader />
            <StatsBar />

            <motion.div
                className="flex flex-col items-center justify-center mt-6 lg:mt-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}>
                        <Button
                            size="lg"
                            className="gap-2 items-center bg-primary hover:bg-primary/90 text-white shadow-md rounded-xl text-md px-8 py-6"
                            onClick={createNewStudySet}>
                            <span>🚀 Start Learning Set</span>
                            <ArrowRight className="h-5 w-5" />
                        </Button>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}>
                        <Dialog
                            open={dialogOpen}
                            onOpenChange={setDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" className="gap-2 items-center bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 rounded-xl px-8 py-6 shadow-md transition-colors">
                                    <Image
                                        src="/dain-logo.png"
                                        alt="Dain Logo"
                                        width={24}
                                        height={24}
                                        className={typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? "invert" : "invert dark:invert-0"}
                                    />
                                    <span className="font-medium text-md">Use Dain</span>
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                    <DialogTitle>
                                        Set up Dain Integration
                                    </DialogTitle>
                                    <DialogDescription>
                                        Follow these steps to integrate Dain
                                        with Study Sets
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <ol className="list-decimal pl-5 space-y-2">
                                        <li>
                                            Go to Dain and turn on Developer
                                            Mode in settings
                                        </li>
                                        <li>
                                            Copy the URL below and add it as
                                            a service
                                        </li>
                                        <li>
                                            Open the BeachHacks Assistant
                                            link to start using Dain
                                        </li>
                                    </ol>

                                    <div className="bg-slate-100 dark:bg-zinc-800 p-3 rounded-md relative text-foreground">
                                        <pre className="text-sm overflow-x-auto whitespace-normal break-all">
                                            {dainServiceUrl.length > 40
                                                ? `${dainServiceUrl.substring(0, 40)}...`
                                                : dainServiceUrl}
                                        </pre>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="absolute top-2 right-2 text-foreground"
                                            onClick={copyToClipboard}>
                                            {copied ? (
                                                "Copied!"
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>

                                    <div className="flex justify-center pt-4">
                                        <Button
                                            onClick={() =>
                                                window.open(
                                                    "https://beachhacks-assistant.dain.org/",
                                                    "_blank",
                                                )
                                            }
                                            className="flex items-center gap-2">
                                            <span>
                                                Open BeachHacks Assistant
                                            </span>
                                            <ExternalLink className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
