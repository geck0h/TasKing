import { useState, useEffect, useRef } from 'react';

type Props = {
  className: string,
  day: string
}

const TaskInputField = ({ className, day }: Props) => {
  const [addFieldSelected, setAddFieldSelected] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);  

  useEffect(() => {
    if(addFieldSelected) {
      inputRef.current?.focus();
    }
  }, [addFieldSelected]);

  async function handleSubmit(event: Event) {
    if(event.code === "Enter") {
      const response = await fetch('http://localhost:8080/api/tasks/', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: event.target.value,
          is_checked: false,
          day: day
        })
      });

      const data = await response.json();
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