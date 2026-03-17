
import api from "../utils/api"

export const getProducts = () => api.get("/products")
export const deleteProduct = (id) => api.delete(`/products/${id}`)
export const updateProduct = (id, formData) => {
  const hasImage = formData.has("image") && formData.get("image") instanceof File
  if (!hasImage) {
    const data = Object.fromEntries(formData.entries())
    return api.put(`/products/${id}`, data)
  }
  return api.put(`/products/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } })
}
export const createProduct = (formData) => api.post("/products", formData, { headers: { "Content-Type": "multipart/form-data" } })
