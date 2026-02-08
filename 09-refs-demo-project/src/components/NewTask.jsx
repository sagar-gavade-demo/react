import React from 'react'
import Button from './Button';
import { useState } from 'react';

export default function NewTask({onAddTask, onTaskDelete}) {

    const [taskInput, setTaskInput] = useState('');

    function handleChange(event){
        setTaskInput(event.target.value);
        // onAdd(event.targer.value);
    }

    function handleClick(){
        onAddTask(taskInput);
        setTaskInput('');
    }

    return (
        <div className='flex items-center gap-4'>
            <input value={taskInput} type='text' className='w-64 px-2 py-1 rounded-sm bg-stone-200' onChange={handleChange} />
            <Button onClick={handleClick}>Add Task</Button>
        </div>
    );
}
