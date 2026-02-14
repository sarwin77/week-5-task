import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RegisterForm from "./components/RegisterForm.jsx";




function App() {
    const [count, setCount] = useState(0)

    return (
        <>

            <section
                className=" main-section
                min-h-screen
                flex justify-center items-center"
            >
                <RegisterForm/>
            </section>
        </>
    )
}

export default App
