import { Card, CardContent } from '../shadcn/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../shadcn/components/ui/carousel';
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '../shadcn/components/ui/progress';
import { useState, useEffect } from 'react';
import { IoCheckmarkCircleSharp, IoCloseCircle } from 'react-icons/io5';

const daysOfWeek = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

interface task {
  name: string,
  id: number,
  is_checked: boolean
}

const TasksPage = () => {
  const [tasks, setTasks] = useState<task[] | undefined>(undefined);

  useEffect(() => {
    fetch('http://localhost:8080/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data))
      .catch(error => console.error('ERROR:', error));
  }, []);

  function determineCompletion(): number {
    if (tasks!.length === 0) 
      return 0;
    
    const completedTasks = tasks!.filter(task => task.is_checked).length;

    return (completedTasks / tasks!.length) * 100;
  }

  return (
    <div className='flex justify-center items-center h-screen'>
      <Carousel className='w-3/7'>
        <CarouselContent>
          {daysOfWeek.map((day, index) => (
            <CarouselItem key={index}>
              <div className='p-1'>
                <Card className='outline-dashed outline-2'>
                  <CardContent className='h-200 w-full p-10'>
                    <Progress className='flex w-full pb-2 items-end gap-2' value={(tasks !== undefined) ? determineCompletion() : 100}>
                      <ProgressLabel className='text-4xl font-semibold'>{day}</ProgressLabel>
                      <ProgressValue className='text-sm' />
                    </Progress>
                    <ul className='h-10/12 w-full overflow-y-auto scrollbar-none'>
                      {(tasks === undefined) ? '' : tasks.map((task) => (
                      <li key={task.id} className='py-4 border-b text-lg'>
                        <button 
                          className='cursor-pointer'
                          type='reset'>{(task.is_checked) ? <IoCheckmarkCircleSharp className='w-10 h-10'/> : <IoCloseCircle className='w-10 h-10' />}</button>
                        <span>{task.name}</span>
                      </li>))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}

export default TasksPage;