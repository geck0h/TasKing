import { Link } from 'react-router-dom';
import { 
  IoHome,
  IoCheckmarkDoneCircle 
} from 'react-icons/io5';

const SideBar = () => {
  
  return(
    <div className='absolute flex flex-col gap-2 right-8 top-1/2 -translate-y-1/2 h-auto w-auto p-2 rounded-2xl border bg-l1-background'>
      <Link to='/home' className='flex items-center justify-center h-20 w-20 p-4 inset-shadow-[0_0_10px_rgba(0,0,0,0.25)] hover:inset-shadow-accent rounded-xl'> 
        <IoHome className='h-16 w-16' />
      </Link>
      <Link to='/tasks' className='flex items-center justify-center h-20 w-20 p-4 inset-shadow-[0_0_10px_rgba(0,0,0,0.25)] hover:inset-shadow-accent rounded-xl'> 
        <IoCheckmarkDoneCircle className='h-16 w-16' />
      </Link>
    </div>
  );
}


export default SideBar;