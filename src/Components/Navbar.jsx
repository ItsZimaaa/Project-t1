import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react"; // Import icons
import DataBase from "../Data/Data";

export default function Navbar() {
    return (
        <nav className="flex w-full items-center justify-center bg-main-100 py-6 text-white">
            <ul className="flex items-center gap-8 text-[14px] font-medium">
                {DataBase.NavbarData.map((item) => {
                    const IconComponent = Icons[item.icon] || Icons.Circle;

                    return (
                        <motion.li
                            key={item.id}
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative flex cursor-pointer items-center gap-2 transition-colors hover:text-blue-400"
                        >
                            <IconComponent size={18} className="opacity-80 group-hover:opacity-100" />

                            <span>{item.title}</span>

                            <motion.div
                                className="absolute -bottom-1 left-0 h-0.5 w-0 bg-blue-400"
                                initial={{ width: 0 }}
                                whileHover={{ width: "100%" }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.li>
                    );
                })}
            </ul>
        </nav>
    );
}