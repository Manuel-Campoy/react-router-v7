import { Form, redirect } from 'react-router'
import { createTask } from '../data/task.js'

export async function newTaskAction({  request }) {
    const formData = await request.formData()
    const title = formData.get('title')
    const description = formData.get('description')

    if (!title || !description || title.trim() === "" || description.trim() === "") {
        throw new Response("", {
            status: 400,
            statusText: 'Todos los campos son obligatorios'
        })
    }

    createTask({ title, description })

    // Despues de crear la taream redirigir a la lista de tareas
    return redirect('/tasks')
}

function NewTaskPage() {
    return (
        <section>
            <h2>Crear Nueva Tarea</h2>
            <Form method="post">
                <div>
                    <label htmlFor='title'>Titulo: </label>
                    <input type="text" id="title" name="title" />
                </div>
                <div>
                    <label htmlFor='description'>Descripcion: </label>
                    <textarea id="description" name="description" rows="4"></textarea>
                </div>
                <button type='submit'>Crear Tarea</button>
            </Form>
        </section>
    )
}

export default NewTaskPage