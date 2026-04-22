import { motion } from "framer-motion";
import { BookOpen, BrainCircuit, Target, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import supabase, { isSupabaseConfigured } from "@/lib/supabase";

export const StatsBar = () => {
    const [totalSets, setTotalSets] = useState<number | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            if (!isSupabaseConfigured) return;
            try {
                // Try to get dynamic total count
                const { count } = await supabase
                    .from("study_sets")
                    .select("*", { count: "exact", head: true });
                if (count !== null) setTotalSets(count);
            } catch (e) {
                // Ignore error, fallback to placeholder
            }
        };
        fetchStats();
    }, []);

    const stats = [
        {
            title: "Total Study Sets",
            value: totalSets !== null ? totalSets : "--",
            icon: BookOpen,
            color: "text-blue-500",
            bgColor: "bg-blue-500/10",
        },
        {
            title: "Questions",
            value: totalSets !== null ? totalSets * 5 : "--", // Placeholder derived value
            icon: BrainCircuit,
            color: "text-purple-500",
            bgColor: "bg-purple-500/10",
        },
        {
            title: "Mastery %",
            value: "--", // Placeholder
            icon: Target,
            color: "text-green-500",
            bgColor: "bg-green-500/10",
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full max-w-5xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
            {stats.map((stat, i) => (
                <motion.div
                    key={stat.title}
                    whileHover={{ y: -2 }}
                    className="bg-card border border-border p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-4"
                >
                    <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">
                            {stat.title}
                        </p>
                        <h3 className="text-2xl font-bold text-foreground tracking-tight">
                            {stat.value}
                        </h3>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
};
