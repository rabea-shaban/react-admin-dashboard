
import api from "../utils/api"

export const getCategories = () => api.get("/categories")
export const deleteCategory = (id) => api.delete(`/categories/${id}`)
export const updateCategory = (id, formData) => {
  const hasImage = formData.has("image") && formData.get("image") instanceof File
  if (!hasImage) {
    const data = Object.fromEntries(formData.entries())
    return api.put(`/categories/${id}`, data)
  }
  return api.put(`/categories/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } })
}
export const createCategory = (formData) => api.post("/categories", formData, { headers: { "Content-Type": "multipart/form-data" } })
