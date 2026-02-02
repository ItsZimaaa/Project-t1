import React from 'react'
import { motion } from 'framer-motion'
import DataBase from '../Data/Data'

export default function Footer() {
    // Utility for the link lists to keep the JSX clean
    const renderLinks = (links) => (
        <ul className="flex flex-col gap-3">
            {links.map((item) => (
                <motion.li
                    key={item.id}
                    whileHover={{ x: 5 }}
                    className="cursor-pointer text-white/70 hover:text-white transition-colors duration-200"
                >
                    {item.title}
                </motion.li>
            ))}
        </ul>
    );

    return (
        <footer className='bg-main-100 text-white side py-20 mt-20 border-t border-white/10'>
            {/* Top Section: Branding/Call to Action */}
            <div className='flex flex-col md:flex-row justify-between items-start gap-10'>
                <div>
                    <p className="uppercase tracking-[0.2em] text-sm text-white/60 mb-4">
                        {DataBase.Footer[0]}
                    </p>
                    <div className='md:text-[40px] text-[28px] font-bold leading-tight'>
                        <h1>{DataBase.Footer[1]}</h1>
                        <h1 className="text-white/40">{DataBase.Footer[2]}</h1>
                    </div>
                </div>

                {/* Optional: Newsletter or Contact trigger */}
                <button className="border border-white/30 px-6 py-3 rounded-full hover:bg-white hover:text-main-100 transition-all">
                    Get in touch
                </button>
            </div>

            {/* Links Grid */}
            <section className='mt-24'>
                <div className='grid md:grid-cols-4 grid-cols-2 md:text-[16px] text-[14px] gap-y-12 gap-x-6'>
                    <div>
                        <h4 className="font-bold mb-6 text-white/40 uppercase text-xs tracking-widest">Company</h4>
                        {renderLinks(DataBase.links1)}
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-white/40 uppercase text-xs tracking-widest">Shop</h4>
                        {renderLinks(DataBase.links2)}
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-white/40 uppercase text-xs tracking-widest">Social</h4>
                        {renderLinks(DataBase.links3)}
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-white/40 uppercase text-xs tracking-widest">Support</h4>
                        {renderLinks(DataBase.links4)}
                    </div>
                </div>
            </section>

            {/* Bottom Bar */}
            <div className='mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50'>
                <p>© {DataBase.Year} Pattern Brands. All rights reserved.</p>
                <div className="flex gap-6">
                    <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                    <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
                </div>
            </div>
        </footer>
    )
}