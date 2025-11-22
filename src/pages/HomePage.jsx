import { useNavigate } from 'react-router'

function HomePage() {
    const navigate = useNavigate()

    function handleGoToTasks(){
        navigate('/tasks')
    }

    return (
        <section>
            <h2>Página de inicio</h2>
            <p>Bienvenido a nuestra página de inicio</p>
            <button onClick={handleGoToTasks}>Ver lista de tareas</button>
        </section>
    )
}

export default HomePage