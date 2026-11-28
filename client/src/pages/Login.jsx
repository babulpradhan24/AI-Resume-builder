import { LockIcon, MailIcon, User2Icon } from 'lucide-react'
import React from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

const Login = ({ onAuthChange }) => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const [state, setState] = React.useState("login")
    const [error, setError] = React.useState('')
    const [success, setSuccess] = React.useState('')

    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        password: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')
        setSuccess('')

        const users = JSON.parse(localStorage.getItem('arb_users') || '[]')

        if (state === 'register') {
            const exists = users.some((user) => user.email === formData.email)
            if (exists) {
                setError('An account with this email already exists.')
                return
            }

            const newUser = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            }

            users.push(newUser)
            localStorage.setItem('arb_users', JSON.stringify(users))
            localStorage.setItem('arb_current_user', JSON.stringify(newUser))
            localStorage.setItem('arb_is_auth', 'true')
            if (onAuthChange) onAuthChange()
            setSuccess('Account created. Redirecting to dashboard...')
            navigate('/app')
            return
        }

        const matchedUser = users.find(
            (user) => user.email === formData.email && user.password === formData.password,
        )

        if (!matchedUser) {
            setError('Invalid email or password.')
            return
        }

        localStorage.setItem('arb_current_user', JSON.stringify(matchedUser))
        localStorage.setItem('arb_is_auth', 'true')
        if (onAuthChange) onAuthChange()
        setSuccess('Login successful. Redirecting to dashboard...')
        navigate('/app')

    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    React.useEffect(() => {
        if (localStorage.getItem('arb_is_auth') === 'true') {
            navigate('/app', { replace: true })
            return
        }

        const queryState = searchParams.get('state')
        if (queryState === 'register') {
            setState('register')
        } else {
            setState('login')
        }
    }, [searchParams])

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-50 dark:bg-slate-900'>
         <form onSubmit={handleSubmit} className="sm:w-[350px] w-full text-center border border-gray-300/60 dark:border-slate-700 rounded-2xl px-8 bg-white dark:bg-slate-800">
                <h1 className="text-gray-900 dark:text-white text-3xl mt-10 font-medium">{state === "login" ? "Login" : "Sign up"}</h1>
                <p className="text-gray-500 dark:text-slate-400 text-sm mt-2">Please {state} to continue</p>
                {state !== "login" && (
                    <div className="flex items-center mt-6 w-full bg-white dark:bg-slate-700 border border-gray-300/80 dark:border-slate-600 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <User2Icon size={16} color="#6B7280" />
                        <input type="text" name="name" placeholder="Name" className="border-none outline-none ring-0 dark:bg-slate-700 dark:text-white" value={formData.name} onChange={handleChange} required />
                    </div>
                )}
                <div className="flex items-center w-full mt-4 bg-white dark:bg-slate-700 border border-gray-300/80 dark:border-slate-600 h-12 rounded-full overflow-hidden pl-6 gap-2">
                    <MailIcon size={13} color="#6B7280" />
                    <input type="email" name="email" placeholder="Email id" className="border-none outline-none ring-0 dark:bg-slate-700 dark:text-white" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="flex items-center mt-4 w-full bg-white dark:bg-slate-700 border border-gray-300/80 dark:border-slate-600 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <LockIcon size={13} color="#6B7280" />
                    <input type="password" name="password" placeholder="Password" className="border-none outline-none ring-0 dark:bg-slate-700 dark:text-white" value={formData.password} onChange={handleChange} required />
                </div>
                <div className="mt-4 text-left text-green-500">
                    <button className="text-sm" type="reset">Forget password?</button>
                </div>
                <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-green-500 hover:opacity-90 transition-opacity">
                    {state === "login" ? "Login" : "Sign up"}
                </button>
                {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
                {success && <p className="text-green-600 text-sm mt-3">{success}</p>}
                <p className="text-gray-500 dark:text-slate-400 text-sm mt-3 mb-11">
                    {state === "login" ? "Don't have an account?" : "Already have an account?"}{' '}
                    <Link
                        to={state === 'login' ? '/login?state=register' : '/login?state=login'}
                        className="text-green-500 hover:underline"
                    >
                        click here
                    </Link>
                </p>
            </form>
    </div>
  )
}

export default Login