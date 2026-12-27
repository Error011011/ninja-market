import Link from 'next/link';
import { navLinks } from '@/data/content';
import { contactLinks } from '@/data/content';

const Footer = () => {
  return (
    <footer className='footer border-t border-border'>
      <div className="container">
        <div className="mb-xl flex flex-col md:flex-row justify-between items-center md:items-start gap-10 lg:gap-0 text-muted-foreground">
          <div className="flex flex-col items-center lg:items-start gap-md text-center lg:text-start">
            <div className='cursor-pointer uppercase font-bold'><Link href={'/'}>NINJA MARKET</Link></div>
            <p className=''>Проектируем и производим оборудование для ниндзя-спорта, гонок с препятствиями и тренировочных залов. Расчёт под ваш зал, сварка, покраска, доставка по России.</p>
          </div>
          <div className="flex flex-col items-center gap-md text-center">
             <h6 className="h6">Навигация</h6>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li className='hover:text-foreground duration-300' key={link.href}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
              <li className='hover:text-foreground duration-300' key='privacy-policy'>
                  <Link href='privacy-policy'>Политика конфиденциальности</Link>
                </li>
            </ul>
          </div>
          <div className="flex flex-col items-center gap-md text-center">
            <h6 className="h6">Контакты</h6>
            <ul className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <li className='hover:text-foreground duration-300' key={link.href}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className='py-lg flex justify-between items-center font-mono text-muted-foreground uppercase border-t border-muted-foreground'>
            <p>© 2026 NINJA MARKET</p>
            {/* <p>Проектирование · монтаж · обслуживание</p> */}

        </div>
      </div>
    </footer>
  );
};

export default Footer;
