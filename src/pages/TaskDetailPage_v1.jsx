import { useParams } from 'react-router';
import { tasks } from '../data/task';

function TaskDetailPage() {
    const { id } = useParams()
    const task = tasks.find((t) => t.id === id)

    if (!task) {
        return (
        <section>
            <h2>Tarea no encontrada</h2>
            <p>La tarea con ID {id} no existe</p>
        </section>
        )
    }

    return (
        <section>
            <h2>Detalle de las tareas</h2>
            <p>ID: {task.id}</p>
            <p>Titulo: {task.title}</p>
        </section>
    )
}

export default TaskDetailPage