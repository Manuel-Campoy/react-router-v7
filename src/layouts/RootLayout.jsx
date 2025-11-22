import { NavLink, Outlet} from 'react-router'

function RootLayout() {
    return (
        <>
        <header>
            <h1>Taller de react router v7</h1>
            <nav>
                <ul>
                <li><NavLink to='/' end>Inicio</NavLink></li>
                <li><NavLink to='/about'>About</NavLink></li>
                <li><NavLink to='/tasks'>Tareas</NavLink></li>
                </ul>
            </nav>
        </header>

        <main>
            <Outlet/>
        </main>
        </>
    )
}

export default RootLayout