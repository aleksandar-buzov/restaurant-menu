import { Route, Routes, Navigate } from "react-router"
import MenuPage from "@/pages/MenuPage"
import MenuItemPage from "@/pages/MenuItemPage"
import AdminLayout from "@/app/layouts/AdminLayout"
import PublicLayout from "@/app/layouts/PublicLayout"
import AdminItemsPage from "@/pages/admin/AdminItemsPage"
import AdminCategoriesPage from "@/pages/admin/AdminCategoriesPage"
import NotFoundPage from "@/pages/NotFoundPage"
import AdminItemFormPage from "@/pages/admin/AdminItemFormPage"

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/menu/:id" element={<MenuItemPage />} />
        <Route path="/" element={<Navigate to="/menu" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="items" element={<AdminItemsPage />} />
        <Route path="items/new" element={<AdminItemFormPage />} />
        <Route path="items/:id/edit" element={<AdminItemFormPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route index element={<Navigate to="items" replace />} />
      </Route>
    </Routes>
  )
}

export default App
