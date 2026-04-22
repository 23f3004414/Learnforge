import Link from "next/link";
import { format } from "date-fns";
import { FileText, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

interface StudySetCardProps {
    id: number | string;
    name: string;
    createdAt: string;
    isActive?: boolean;
    madeWithDain?: boolean;
    progress?: number; // 0-100 percentage
}

export const StudySetCard = ({
    id,
    name,
    createdAt,
    isActive = false,
    madeWithDain = false,
    progress,
}: StudySetCardProps) => {
    // Generate a subtle placeholder progress if undefined, bounded 10-90
    const displayProgress = progress !== undefined ? progress : 0; 
    
    return (
        <Link href={`/study-set/${id}`} className="block w-full mb-2">
            <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative p-4 rounded-xl border transition-all duration-200 
                    ${isActive 
                        ? "bg-primary/5 border-primary/20 shadow-sm" 
                        : "bg-card border-border hover:border-primary/30 hover:shadow-md"
                    }
                `}
            >
                <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 max-w-[85%]">
                        <div className={`p-2 rounded-lg shrink-0 ${isActive ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors'}`}>
                            <FileText className="w-4 h-4" />
                        </div>
                        <div className="truncate">
                            <h3 className="font-semibold text-sm truncate text-foreground pr-2" title={name}>
                                {name}
                            </h3>
                            <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                                <span>{format(new Date(createdAt), "MMM d, yyyy")}</span>
                            </p>
                        </div>
                    </div>
                    
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isActive ? 'text-primary' : 'text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1'}`} />
                </div>
                
                <p className="text-[11px] text-muted-foreground/80 font-medium tracking-wide uppercase mb-3">
                    AI-powered study set
                </p>

                {/* Progress bar visual */}
                <div className="w-full bg-secondary rounded-full h-1.5 mb-2 overflow-hidden">
                    <div 
                        className="bg-primary h-1.5 rounded-full transition-all duration-500 ease-in-out" 
                        style={{ width: `${displayProgress}%` }}
                    />
                </div>

                {madeWithDain && (
                    <div className="flex items-center absolute bottom-3 right-3 bg-black/90 dark:bg-black rounded px-1.5 py-0.5 shadow-sm">
                        <Image
                            src="/dain-logo.png"
                            alt="Dain Logo"
                            width={10}
                            height={10}
                            className="mr-1 opacity-90"
                        />
                        <span className="text-white text-[9px] font-medium tracking-wide">
                            Made with Dain
                        </span>
                    </div>
                )}
            </motion.div>
        </Link>
    );
};
