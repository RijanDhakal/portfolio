import { Outlet } from "react-router-dom"
import { PageWrapper } from "./components/page-wrapper"

function App() {
  return (
    <div className="w-screen h-screen" >
      <PageWrapper>
        <Outlet />
      </PageWrapper>
    </div>
  )
}

export default App