import { Link } from 'react-router';
import { getTasks } from '../data/task';

export function tasksLoader() {
    const tasks = getTasks()
    return tasks
}

function TasksPage() {
    const tasks = tasksLoader()

    return (
        <section>
            <h2>Lista de Tareas</h2>

            <p>
                <Link to='/tasks/new'>Crear nueva tarea</Link>
            </p>

            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default TasksPage