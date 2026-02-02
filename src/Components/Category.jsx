import { motion } from "framer-motion";
import DataBase from "../Data/Data";

export default function Category() {
    return (
        <div className="py-20">
            <motion.h1
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="md:text-[32px] md:w-145 text-[20px] md:pb-16 font-bold pb-8 text-main-100 border-b border-main-100/10 mb-10"
            >
                {DataBase.Page}
            </motion.h1>

            <div className="grid md:grid-cols-3 grid-cols-1 gap-y-12 md:gap-y-20 gap-x-10">
                {DataBase.Category.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group flex flex-col gap-5 cursor-pointer"
                    >
                        <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                            <motion.img
                                whileHover={{ scale: 1.08 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                src={item.img}
                                alt={item.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-main-100/5 group-hover:bg-transparent transition-colors duration-300" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <h2 className="md:text-[22px] text-[18px] font-bold text-main-100 group-hover:text-main-200 transition-colors">
                                {item.title}
                            </h2>
                            <p className="uppercase text-text-100/60 text-[11px] tracking-widest font-medium">
                                {item.paragraph}
                            </p>

                            <div className="h-[2px] w-0 bg-main-200 group-hover:w-12 transition-all duration-300 mt-2" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}