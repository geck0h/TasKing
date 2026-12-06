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
import { IoCheckmarkCircleSharp, IoCloseCircle, IoPencil } from 'react-icons/io5';

interface task {
  name: string,
  is_checked: boolean,
  day: string
}

const week: {day: string, tasks?: task[]}[] = [
  { day: 'Monday' },
  { day: 'Tuesday' },
  { day: 'Wednesday' },
  { day: 'Thursday' },
  { day: 'Friday' },
  { day: 'Saturday' },
  { day: 'Sunday' }
];

const TasksPage = () => {
  const [groupedTasks, setGroupedTasks] = useState<{day: string, tasks?: task[]}[]>(week);

  useEffect(() => {
    fetch('http://localhost:8080/api/tasks')
      .then(response => response.json())
      .then(data => mapTasks(data as task[]))
      .catch(error => console.error('ERROR:', error));
  }, []);

  function determineCompletion(tasks: task[]): number {
    const completedTasksCount = tasks.filter(task => task.is_checked === true).length;
    const totalTasksCount = tasks.length;
    return (completedTasksCount / totalTasksCount) * 100;
  }

  function mapTasks(tasks: task[]): void {
    const newTasks = week.map(({ day }) => ({
      day,
      tasks: tasks.filter(task => task.day === day)
    }));
    setGroupedTasks(newTasks);
  }

  async function postTaskStatus({ name, is_checked, day }: task): Promise<void> {
    const response = await fetch('http://localhost:8080/api/tasks', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        is_checked: !is_checked,
        day
      })
    });

    const updatedTask = await response.json();
    
    setGroupedTasks(prev =>
      prev.map(group => ({
        ...group,
        tasks: group.tasks?.map(task =>
          (task.name === updatedTask.name && task.day === updatedTask.day)
            ? updatedTask
            : task
        )
      }))
    );
  }

  return (
    <div className='flex justify-center items-center h-screen'>
      <Carousel className='w-3/7'>
        <CarouselContent>
          {groupedTasks.map(({day, tasks}, index) => (
            <CarouselItem key={index}>
              <div className='p-1'>
                <Card className='outline-dashed outline-2'>
                  <CardContent className='h-200 w-full p-10'>
                    <Progress className='flex w-full pb-2 items-end gap-2' value={(tasks !== undefined) ? determineCompletion(tasks) : 100}>
                      <ProgressLabel className='text-4xl font-semibold'>{day}</ProgressLabel>
                      <ProgressValue className='text-sm' />
                    </Progress>
                    <ul className='h-10/12 w-full overflow-y-auto scrollbar-none'>
                      {(tasks === undefined) ? '' : tasks.map((task, idx) => (
                      <li key={idx} className='py-4 border-b text-lg'>
                        <div className='inline-flex justify-start items-center w-[90%]'>
                          <button 
                            className='cursor-pointer'
                            onClick={async () => postTaskStatus(task)}
                            >{(task.is_checked) ? <IoCheckmarkCircleSharp className='w-10 h-10'/> : <IoCloseCircle className='w-10 h-10' />}</button>
                          <span className='flex-1 pl-2'>{task.name}</span>
                        </div>
                        <button 
                          className='float-right cursor-pointer'
                        ><IoPencil className='w-5 h-5' /></button>
                      </li>))}
                    </ul>
                    <div className='flex justify-around'>
                      <button className='w-1/3 h-10 rounded-2xl bg-accent text-lg text-accent-foreground'>Add task</button>
                      <button className='w-1/3 h-10 rounded-2xl bg-destructive text-lg text-accent-foreground'>Delete task</button>
                    </div>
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