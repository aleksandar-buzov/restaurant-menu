import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import "@/i18n"
import App from "@/app/App"
import { BrowserRouter } from "react-router"
import MenuProvider from "@/api/MenuProvider"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <MenuProvider>
        <App />
      </MenuProvider>
    </BrowserRouter>
  </StrictMode>,
)
