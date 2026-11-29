import { Component, type ErrorInfo, type ReactNode } from 'react'
import { RotateCw } from 'lucide-react'

interface Props { children: ReactNode }
interface State { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }
  static getDerivedStateFromError(): State { return { hasError: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('BITE app error:', error, info.componentStack) }
  render() {
    if (this.state.hasError) return <main className="error-screen"><span className="brand-mark">B</span><p className="eyebrow">Что-то пошло не так</p><h1>Но это легко исправить</h1><p className="muted">Обнови экран — и продолжим собирать вкусный заказ.</p><button className="button button-primary" onClick={() => this.setState({ hasError: false })}><RotateCw size={17}/> Попробовать снова</button></main>
    return this.props.children
  }
}
