import { Card, CardContent } from '../shadcn/components/ui/card';
import TaskInputField from './TaskInputField';
import { type Task } from '../types/Task';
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
import { useState, useEffect, useRef } from 'react';
import { 
  IoCheckmarkCircleSharp, 
  IoCloseCircle, 
  IoPencil,
  IoCloseOutline
 } from 'react-icons/io5';

const week: {day: string, tasks?: Task[]}[] = [
  { day: 'Monday' },
  { day: 'Tuesday' },
  { day: 'Wednesday' },
  { day: 'Thursday' },
  { day: 'Friday' },
  { day: 'Saturday' },
  { day: 'Sunday' }
];

const TasksPage = () => {
  const [groupedTasks, setGroupedTasks] = useState<{day: string, tasks?: Task[]}[]>(week);
  const [addFieldSelected, setAddFieldSelected] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/tasks')
      .then(response => response.json())
      .then(data => mapTasks(data as Task[]))
      .catch(error => console.error('ERROR:', error));
  }, []);

  useEffect(() => {
    if(addFieldSelected) 
      inputRef.current?.focus();
  }, [addFieldSelected]);

  function determineCompletion(tasks: Task[]): number {
    const completedTasksCount = tasks.filter(task => task.is_checked === true).length;
    const totalTasksCount = tasks.length;
    return (completedTasksCount / totalTasksCount) * 100;
  }

  function mapTasks(tasks: Task[]): void {
    const newTasks = week.map(({ day }) => ({
      day,
      tasks: tasks.filter(task => task.day === day)
    }));
    setGroupedTasks(newTasks);
  }

  async function postTaskStatus({ name, is_checked, day }: Task): Promise<void> {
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

  function handleAddTask(data: Task) {
    setGroupedTasks(prev =>
      prev.map(group =>
        group.day === data.day
          ? {
              ...group,
              tasks: [...(group.tasks ?? []), data]
            }
          : group
      )
    );
  }

  async function handleDeleteTask(data: Task) {
    setGroupedTasks(prev =>
      prev.map(group =>
        group.day === data.day
          ? {
              ...group,
              tasks: group.tasks?.filter(
                task => task.name !== data.name
              )
            }
          : group
      )
    );

    const response = await fetch('http://localhost:8080/api/tasks', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.name,
        is_checked: data.is_checked,
        day: data.day
      })
    });

    if(response.status !== 200) {
      console.log(response);
    }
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
                        <div className='inline-flex justify-start items-center w-full h-12'>
                          <button 
                            className='cursor-pointer'
                            onClick={async () => postTaskStatus(task)}
                            >{(task.is_checked) ? <IoCheckmarkCircleSharp className='w-10 h-10'/> : <IoCloseCircle className='w-10 h-10' />}</button>
                          <span className='flex-1 pl-2'>{task.name}</span>
                          <div className='inline-flex flex-col justify-between h-12'>
                            <button 
                              className='cursor-pointer'
                            ><IoPencil className='w-5 h-5 hover:text-accent' /></button>
                            <button 
                              className='cursor-pointer'
                              onClick={() => handleDeleteTask(task)}
                            ><IoCloseOutline className='w-5 h-5 hover:text-destructive' /></button>
                          </div>
                        </div>
                      </li>))}
                      <li className='pt-8 text-lg'>
                        <div className='inline-flex justify-start items-end w-full h-12'>
                          <TaskInputField 
                            className='flex-1 border-b border-transparent hover:border-muted focus:border-muted outline-none transition-[border] duration-100 text-muted-foreground text-center'
                            day={day}
                            onAddTask={handleAddTask}
                          />
                        </div>
                      </li>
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