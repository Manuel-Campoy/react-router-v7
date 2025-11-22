import { useLoaderData } from 'react-router';
import { getTask } from '../data/task';

export function taskDetailLoader({ params }){
    const task = getTask(params.id)

    if(!task) {
        throw new Response("", {
            status: 404,
            statusText: 'Tarea no encontrada'
        })
    }

    return task
}

function TaskDetailPage() {
    const task = useLoaderData()

    return (
        <section>
            <h2>Detalle de las tareas</h2>
            <p>ID: {task.id}</p>
            <p>Titulo: {task.title}</p>
            <p>Descripción: {task.description}</p>
        </section>
    )
}

export default TaskDetailPage