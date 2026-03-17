import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { createProduct } from "../services/productService"
import { getCategories } from "../services/categoryService"

export default function AddProduct() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    getCategories()
      .then(({ data }) => setCategories(data))
      .catch(() => {})
  }, [])

  const handleImage = (e) => {
    const file = e.target.files[0]
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const submit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const formData = new FormData(e.target)
      formData.append("image", image)
      await createProduct(formData)
      navigate("/products")
    } catch {
      setError("حدث خطأ أثناء إضافة المنتج")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">إضافة منتج جديد</h2>

      <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <form onSubmit={submit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">اسم المنتج</label>
            <input
              name="name"
              required
              placeholder="مثال: آيفون 15 برو"
              className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">السعر</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                required
                placeholder="0.00"
                className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-slate-500 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">الفئة</label>
            <select
              name="categoryId"
              required
              defaultValue=""
              className="w-full bg-slate-900/70 border border-slate-600 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition appearance-none cursor-pointer"
            >
              <option value="" disabled className="text-slate-500">اختر الفئة...</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id} className="bg-slate-800">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">الوصف</label>
            <textarea
              name="description"
              rows={3}
              placeholder="وصف مختصر للمنتج..."
              className="w-full bg-slate-900/70 border border-slate-600 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">صورة المنتج</label>
            <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-slate-600 rounded-xl cursor-pointer hover:border-indigo-500 transition overflow-hidden bg-slate-900/50">
              {preview ? (
                <img src={preview} alt="preview" className="h-full w-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-slate-500">
                  <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">اضغط لرفع صورة</span>
                </div>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
            </label>
          </div>

          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">{error}</p>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold rounded-xl py-3 text-sm transition shadow-lg shadow-indigo-500/20"
            >
              {loading ? "جاري الحفظ..." : "إضافة المنتج"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="px-5 bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold rounded-xl py-3 text-sm transition"
            >
              إلغاء
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
