import { useState, useEffect, useRef, type KeyboardEvent } from 'react';
import { type Task } from '../types/Task';

type Props = {
  className: string,
  day: string,
  onAddTask: (data: Task) => void
}

const TaskInputField = ({ className, day, onAddTask }: Props) => {
  const [addFieldSelected, setAddFieldSelected] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);  

  useEffect(() => {
    if(addFieldSelected) {
      inputRef.current?.focus();
    }
  }, [addFieldSelected]);

  async function handleSubmit(event: KeyboardEvent<HTMLInputElement>) {
    if(event.key === "Enter") {

      const input = event.currentTarget;
      if(!input) return;


      const response = await fetch('http://localhost:8080/api/tasks/', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: input.value,
          is_checked: false,
          day: day
        })
      });

      if(response.ok) {
        const data = await response.json();
        onAddTask(data);
        input.value = '';
      } else {
        const error = await response.json();
        console.log(error);
      }
    }
  }

  return (
    (!addFieldSelected) 
      ? <span 
          className={className}
          onClick={() => setAddFieldSelected(true)}
        >Add task</span>
      : <input
          className={className}
          onBlur={() => setAddFieldSelected(false)}
          onKeyDown={(e) => handleSubmit(e)}
          ref={inputRef}
        />
  )
}

export default TaskInputField;