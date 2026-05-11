import { HomeIcon , File , UserRound } from 'lucide-react'
import NavButton from './NavButton';
import Link from 'next/link';
import { ModeToggle } from './ModeToggle';

const Header = () => {
  return (
    <div className="border-b p-1  border-gray-600 sticky top-0 z-20 animate-slide">
         <div className='flex items-center justify-between'>
            <div className="flex items-center">
                <NavButton href="/" title="Home Page" icon={HomeIcon}/>
                <Link className='text-xl hidden font-bold sm:block' href="/">
                  Computer-Repair 
                </Link>
            </div>

            <div className="flex  ">
            <NavButton href="/tickets" title="Home Page" icon={File}/>
            <NavButton href="/customers" title="Home Page" icon={UserRound}/>
            <ModeToggle />
            </div>
         </div>
    </div>
  )
}

export default Header;
