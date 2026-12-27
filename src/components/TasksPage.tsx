import { Card, CardContent } from '../shadcn/components/ui/card';
import TaskInputField from './TaskInputField';
import { type Task } from '../types/Task';
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '../shadcn/components/ui/progress';
import { useState, useEffect } from 'react';
import { 
  IoCheckmark,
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
  const [selectedDay, setSelectedDay] = useState(new Date().toLocaleDateString('en-US', {weekday: 'long'}));

  useEffect(() => {
    fetch('http://localhost:8080/api/tasks')
      .then(response => response.json())
      .then(data => mapTasks(data as Task[]))
      .catch(error => console.error('ERROR:', error));
  }, []);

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

  function handleAddTask(data: Task): void {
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

  async function handleDeleteTask(data: Task): Promise<void> {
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
    <div className="flex justify-center items-center h-screen gap-6">
      <div className={`w-3/7 duration-100 ease-intransition-transform transition-opacity ${(selectedDay) ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
        {groupedTasks
          .filter(group => group.day === selectedDay)
          .map(({ day, tasks }) => (
            <Card key={day} className="bg-l1-background text-foreground">
              <CardContent className="h-200 w-full p-10">
                <Progress
                  className="flex w-full pb-2 items-end gap-2"
                  value={tasks?.length ? determineCompletion(tasks) : 0}
                >
                  <ProgressLabel className="text-4xl font-semibold">
                    {day}
                  </ProgressLabel>
                  <ProgressValue className="text-sm" />
                </Progress>
                <ul className="h-11/12 w-full overflow-y-auto scrollbar-none">
                  {tasks?.map((task, idx) => (
                    <li key={idx} className="shrink-0 py-4 border-b border-muted text-lg">
                      <div className="flex justify-start items-center w-full h-12">
                        <button
                          className="w-10 h-10 cursor-pointer"
                          onClick={() => postTaskStatus(task)}
                        >
                          <div className={`flex items-center justify-center w-full h-full rounded-xl border-2 border-muted ${task.is_checked && 'bg-muted/20'}`}>
                            {task.is_checked && <IoCheckmark className='w-7 h-7'/>}
                          </div>
                        </button>
                        <span className={`flex-1 pl-2 ${task.is_checked && 'text-muted line-through'}`}>
                          {task.name}
                        </span>
                        <div className="inline-flex flex-col justify-between h-12">
                          <button
                            className="cursor-pointer"
                            onClick={() => console.log('edit')}
                          >
                            <IoPencil className="w-5 h-5 hover:text-accent" />
                          </button>
                          <button
                            className="cursor-pointer"
                            onClick={() => handleDeleteTask(task)}
                          >
                            <IoCloseOutline className="w-5 h-5 hover:text-destructive" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                  <li className="pt-8 text-lg">
                    <div className="inline-flex justify-start items-end w-full h-12">
                      <TaskInputField
                        className="flex-1 border-b border-transparent hover:border-muted focus:border-muted outline-none transition-[border] duration-100 text-muted-foreground text-center"
                        day={day}
                        onAddTask={handleAddTask}
                      />
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          ))}
      </div>
      <div className="flex flex-col gap-2 items-center p-2 border border-border rounded-lg bg-l1-background">
        {groupedTasks.map(({ day }) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`flex items-center justify-center size-16 rounded-lg cursor-pointer transition-colors
              ${selectedDay === day
                ? 'bg-accent text-accent-foreground'
                : 'bg-l2-background hover:bg-muted/20'
              }`}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>
    </div>
  );

}

export default TasksPage;