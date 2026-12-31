import { Link } from 'react-router-dom';
import { 
  IoHome,
  IoCheckmarkDoneCircle 
} from 'react-icons/io5';
import { useState, useEffect } from 'react';

type Page = 'home' | 'tasks';

const navItems = [
  { path: "/home", icon: IoHome },
  { path: "/tasks", icon: IoCheckmarkDoneCircle },
];

const selectedPageCookie = decodeURIComponent(
  document.cookie
    .split('; ')
    .find(cookie => cookie.startsWith('selectedPage='))
    ?.split('=')[1] ?? 'home'
);

const SideBar = () => {
  const [selectedPage, setSelectedPage] = useState<Page>(selectedPageCookie as Page);

  useEffect(() => {
    document.cookie = `selectedPage=${selectedPage}`;
  }, [selectedPage]);
  
  return(
    <div className='absolute flex flex-col gap-2 right-8 top-1/2 -translate-y-1/2 h-auto w-auto p-2 rounded-2xl border bg-l1-background'>
      {navItems.map(({ path, icon: Icon }) => (
        <Link to={path}
          className='flex items-center justify-center h-20 w-20 p-4 inset-shadow-[0_0_10px_rgba(0,0,0,0.25)] hover:inset-shadow-accent rounded-xl'
          onClick={() => setSelectedPage(path.slice(1).toLowerCase() as Page)}
          key={path}
        > 
          <Icon className={`h-16 w-16 ${selectedPage === path.slice(1).toLowerCase() && 'text-accent'}`} />
        </Link>
      ))}
    </div>
  );
}


export default SideBar;