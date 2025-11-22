export const tasks = [
    {
        id: '1', title: 'Repasar conceptos de React'
    },
    {
        id: '2', title: 'Crear una aplicación con rutas anidadas'
    },
    {
        id: '3', title: 'Implementar navegación entre páginas'
    }
]

let tasks_loader = [
    {
        id: '1', title: 'Repasar conceptos de react router', description: 'Estudiar la documentación oficial y ejemplos prácticos'
    },
    {
        id: '2', title: 'Crear una aplicacion con rutas anidadas', description: 'Diseñar una estructura de rutas que incluya rutas hijas'
    },
    {
        id: '3', title: 'Implementar navegación entre páginas', description: 'Configurar enlaces y botones para navegar entre diferentes vistas'
    }
]

export function getTasks() {
    return tasks_loader
}

export function getTask(id) {
    return tasks_loader.find((task) => task.id === id)
}

export function createTask({ title, description }){
    const newTask = {
        id: String(Date.now), // Id, solo para demo
        title,
        description
    }

    tasks_loader = [...tasks_loader, newTask]

    return newTask
}