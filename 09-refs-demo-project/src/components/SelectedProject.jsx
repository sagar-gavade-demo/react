import React from 'react'
import Tasks from './Tasks';

export default function SelectedProject({ tasks, project , onDelete, onAddTask, onTaskDelete}) {

    const foramtedDate = new Date(project.dueDate).toLocaleDateString('en-us', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return (
        <div className='pl-4 w-2/3 mt-16'>
            <header className='pb-4 mb-4 border-b-2 border-stone-300'>
                <div className='flex items-center justify-center'>
                    <h1 className='text-3xl font-bold text-stone-600 mb-2'>
                        {project.title}
                    </h1>
                    <button 
                    className='text-red-700 hover:text-shadow-stone-950 pl-4'
                    onClick={onDelete}
                    >
                        Delete
                    </button>
                </div>
            </header>
            <p className='mb-4 text-stone-400'>{foramtedDate}</p>
            <p className='text-stone-900 whitespace-pre-wrap'>{project.description}</p>
            <Tasks tasks={tasks} onAddTask={onAddTask} onTaskDelete={onTaskDelete}/>
        </div>
    )
}
