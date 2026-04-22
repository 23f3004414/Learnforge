import { motion } from "framer-motion";

interface ProgressBarProps {
    current: number;
    total: number;
}

export const ProgressBar = ({ current, total }: ProgressBarProps) => {
    const percentage = total > 0 ? (current / total) * 100 : 0;

    return (
        <div className="w-full mb-6">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                    Progress
                </span>
                <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    {current} / {total}
                </span>
            </div>
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="h-full bg-primary rounded-full relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20 animate-pulse" />
                </motion.div>
            </div>
        </div>
    );
};
