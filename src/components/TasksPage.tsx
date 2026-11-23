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

const daysOfWeek: string[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const TasksPage = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
      <Carousel className='w-3/7'>
        <CarouselContent>
          {daysOfWeek.map((day, index) => (
            <CarouselItem key={index}>
              <div className='p-1'>
                <Card className='outline-dashed outline-2'>
                  <CardContent className='h-200 w-full p-10'>
                    <Progress className='flex w-full items-end gap-2' value={33}>
                      <ProgressLabel className='text-4xl font-semibold'>{day}</ProgressLabel>
                      <ProgressValue className='text-sm' />
                    </Progress>
                    <ul className='h-100 w-full overflow-y-auto scrollbar-none'>
                      {Array.from(Array(10)).map(() => (<li className='py-4 border-b text-lg'>
                        <button className='bg-blue-500 w-10 h-10 hover:bg-blue-400' type='reset'></button>
                        <span>Make beeekfast</span>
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