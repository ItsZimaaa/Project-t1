import { motion } from "framer-motion";
import Category from "../Components/Category";
import DataBase from "../Data/Data";

export default function Home() {
    const containerVars = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVars = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="side min-h-screen">
            <motion.div
                variants={containerVars}
                initial="hidden"
                animate="visible"
                className="md:h-screen h-[80vh] flex flex-col justify-center space-y-4"
            >
                <motion.div variants={itemVars} className="flex items-center gap-3">
                    <div className="" />
                    <p className="md:text-[18px] text-[14px] font-medium uppercase tracking-[0.2em]">
                        {DataBase.Home[0]}
                    </p>
                </motion.div>

                <motion.h1
                    variants={itemVars}
                    className="md:text-[90px] text-[48px] font-bold leading-[1.1] max-w-4xl"
                >
                    {DataBase.Home[1]}
                </motion.h1>

                <motion.div
                    variants={itemVars}
                    className="pt-10"
                >
                    <button className="px-8 py-3 bg-main-100 text-milk-100 rounded-full hover:bg-main-200 transition-all duration-300 transform hover:scale-105">
                        Explore More
                    </button>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
            >
                <Category />
            </motion.div>
        </section>
    );
}