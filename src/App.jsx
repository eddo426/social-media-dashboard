import Header from "./components/Header"
import { OverviewContainer, OverviewTodayContainer } from "./components/OverviewContainer"
import { useTheme } from "./hooks/useTheme"

function App() {
  const [theme, setTheme, isDark] = useTheme()

  return (
    <div className="min-h-screen flex flex-col">
      <Header theme={theme} setTheme={setTheme} isDark={isDark} />
      <main className="flex-1">
        <OverviewContainer />
        <OverviewTodayContainer/>
      </main>
      <footer className="bg-gray-100 dark:bg-gray-800 py-4 text-center text-gray-600 dark:text-gray-400">
        <p>Challenge by <a className="text-blue-600 underline cursor-pointer" href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>. Coded by <a className="text-blue-600 underline cursor-pointer" href="https://github.com/eddo426" target="_blank">eddo426</a>.</p>
      </footer>
    </div>
  )
}

export default App