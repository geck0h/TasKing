import { type Pairs } from '../types/Pairs';
// import { type Task } from '../types/Task';
// import { useState, useEffect } from 'react';

type Props = {
  pairs: Pairs;
};

const StatsShowcase = ({ pairs }: Props) => (
  <div className='flex flex-col justify-between w-full h-full'>
    {Object.entries(pairs).map(([key, value]) => (
      <div 
        key={key}
        className='flex items-center justify-between gap-1'
      >
        <span className='text-lg text-foreground'>{key.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')}</span> {/* im so smart */} 
        <div className='h-0.5 flex-1 bg-muted' /> 
        <span className='text-lg text-foreground'>{value ?? 0}</span>
      </div>
    ))}
  </div>
);


export default StatsShowcase;