import './App.css'
import NotificationProvider from './contexts/NotificationContext'
import Routes from './routes'
import { JWTProvider as AuthProvider } from './contexts/JWTContext'
function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <Routes />
      </AuthProvider>
    </NotificationProvider>
  )
}

export default App
