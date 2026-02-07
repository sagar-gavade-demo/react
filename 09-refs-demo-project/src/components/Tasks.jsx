import NewTask from "./NewTask"

export default function Tasks({ onAddTask, onTaskDelete, tasks }) {
    return (
        <>
            <section>
                <h2 className="text-2xl font-bold text-stone-700 mb-4">New Task</h2>
                <NewTask onAddTask={onAddTask} />
                {tasks.length === 0 && (<p className="text-stone-800 mb-4">This project doesn't have any task right now</p>)}

                {tasks.length != 0 &&
                    (<ul className="pt-4 bg-ston-100 mt-8 rounded-md">
                        {tasks.map((task) => {
                            return (
                                <li key={task.taskId} className="flex justify-between my-4">
                                    <span>{task.text}</span>
                                    <button
                                        className="pl-4 text-red-600"
                                        onClick={()=>{onTaskDelete(task.taskId)}}
                                    >
                                        Clear
                                    </button>
                                </li>
                            )
                        })}
                    </ul>)}
            </section>
        </>
    )
}
