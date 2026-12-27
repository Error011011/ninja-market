'use client'

import Link from 'next/link';
import { HiMenuAlt4 } from "react-icons/hi";
import MobileNav from './MobileNav';
import { Button } from './ui/Button';
import { useState, useCallback } from 'react';
import { navLinks } from '@/data/content';
import { IoCartOutline } from "react-icons/io5";
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { useCartStore } from '@/store/store';


const Header = () => {
  const hasHydrated = useHasHydrated();
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const [menuOpen, setMenuOpen] = useState<boolean>(false)

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])


  return (
    <header className="header border-b border-border">
      <div className="container">
        <div className='flex justify-between items-center'>

                <div className='cursor-pointer uppercase font-bold'><Link href={'/'}>Ninja Market</Link></div>
                <nav className='hidden lg:block text-muted-foreground'>
                    <ul className='flex items-center gap-lg uppercase font-mono'>
                        {navLinks.map((link) => (
                            <li className='hover:text-foreground duration-300' key={link.href}>
                                <Link href={link.href}>{link.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                
               
                    <Link className='py-xs px-sm hidden lg:flex items-center gap-sm border border-border hover:bg-accent font-mono uppercase rounded-full text-[14px] duration-300' href={'/cart'}>
                        <span>Корзина</span>
                        {hasHydrated && totalItems > 0 && (
                            <span className="text-signal">{totalItems}</span>
                        )}   
                    </Link>
 

                <button type='button' onClick={toggleMenu} className="lg:hidden">
                    <HiMenuAlt4 className="w-10 h-10 cursor-pointer" />
                </button>

                {/* <MobileNav /> */}
                <MobileNav isOpen={menuOpen} onToggle={toggleMenu} onClose={closeMenu}/>

            </div>
      </div>
    </header>
  );
};

export default Header;
