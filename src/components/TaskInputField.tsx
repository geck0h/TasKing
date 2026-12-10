import { useState, useEffect, useRef } from 'react';

type Props = {
  className: string
}

const TaskInputField = ({ className }: Props) => {
  const [addFieldSelected, setAddFieldSelected] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);  

  useEffect(() => {
    if(addFieldSelected) {
      inputRef.current?.focus();
    }
  }, [addFieldSelected]);

  return (
    (!addFieldSelected) 
      ? <span 
          className={className}
          onClick={() => setAddFieldSelected(true)}
        >Add task</span>
      : <input
          className={className}
          onBlur={() => setAddFieldSelected(false)}
          ref={inputRef}
        />
  )
}

export default TaskInputField;