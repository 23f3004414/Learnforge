import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const DashboardHeader = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-5xl mx-auto mb-8 mt-4"
        >
            <div className="flex flex-col items-center text-center space-y-4 bg-gradient-to-br from-card to-card/50 p-8 rounded-3xl border border-border shadow-sm">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2"
                >
                    <Sparkles className="w-4 h-4" />
                    <span>AI Learning Platform</span>
                </motion.div>
                
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                    Turn your notes into <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">mastery</span>
                </h1>
                
                <p className="text-lg text-muted-foreground pb-2 max-w-2xl font-medium">
                    Upload &rarr; Learn &rarr; Test &rarr; Improve with AI
                </p>
            </div>
        </motion.div>
    );
};
