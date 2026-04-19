import { createFileRoute } from '@tanstack/react-router'
import Tasbih from '../components/Tasbih'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <Tasbih />
}
