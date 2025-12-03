import { useEffect, useState } from "react";
import axios from "axios";
import { Package, Plus, Edit2, Trash2, X, Check } from "lucide-react";

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: 0 });
  const [editing, setEditing] = useState(null);

  // FETCH ALL ITEMS FROM DJANGO
  const fetchItems = () => {
    axios.get("/api/items/")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // CREATE or UPDATE
  const saveItem = () => {
    if (!form.name.trim()) return;

    const payload = {
      name: form.name,
      quantity: Number(form.quantity),
    };

    if (editing) {
      // UPDATE
      axios.put(`/api/items/${editing}/`, payload)
        .then(() => {
          setEditing(null);
          setForm({ name: "", quantity: 0 });
          fetchItems();
        })
        .catch((err) => console.error(err));
    } else {
      // CREATE
      axios.post("/api/items/", payload)
        .then(() => {
          setForm({ name: "", quantity: 0 });
          fetchItems();
        })
        .catch((err) => console.error(err));
    }
  };

  // EDIT MODE
  const editItem = (item) => {
    setEditing(item.id);
    setForm({ name: item.name, quantity: item.quantity });
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm({ name: "", quantity: 0 });
  };

  // DELETE
  const deleteItem = (id) => {
    axios.delete(`/api/items/${id}/`)
      .then(() => fetchItems())
      .catch((err) => console.error(err));
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Inventory Manager
          </h1>
          <p className="text-gray-600">Manage your items with ease</p>
        </div>

        {/* Form Card */}
        <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl p-6 mb-8 border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              {editing ? (
                <>
                  <Edit2 className="w-5 h-5 text-amber-500" />
                  Edit Item
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 text-blue-500" />
                  Add New Item
                </>
              )}
            </h2>
            {editing && (
              <button
                onClick={cancelEdit}
                className="text-gray-400 hover:text-gray-600 transition-colors [color-scheme:light] bg-gray-100"
              >
                <X className="w-5 h-5 bg-gray-100 text-gray-500 [color-scheme:light]" />
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              className="flex-1 border-2 border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all bg-white text-gray-900 placeholder-gray-400"
              placeholder="Item Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              onKeyPress={(e) => e.key === "Enter" && saveItem()}
            />

            <input
              type="number"
              className="sm:w-32 border-2 border-gray-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all bg-white text-gray-900 placeholder-gray-400  [color-scheme:light]"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: parseInt(e.target.value) || 0 })
              }
              onKeyPress={(e) => e.key === "Enter" && saveItem()}
            />

            <button
              onClick={saveItem}
              disabled={!form.name.trim()}
              className={`sm:w-auto px-6 py-3 rounded-xl font-medium text-white transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                editing
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-lg shadow-amber-500/30"
                  : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg shadow-blue-500/30"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {editing ? (
                <>
                  <Check className="w-5 h-5" />
                  Update
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  Add Item
                </>
              )}
            </button>
          </div>
        </div>

        {/* Items Grid */}
        {items.length === 0 ? (
          <div className="text-center py-12 bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-dashed border-gray-300">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No items yet
            </h3>
            <p className="text-gray-500">Add your first item to get started</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border border-gray-100 group"
                style={{
                  animation: `fadeIn 0.3s ease-out ${index * 0.05}s both`,
                }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">Quantity:</span>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                          item.quantity === 0
                            ? "bg-red-100 text-red-700"
                            : item.quantity < 10
                            ? "bg-amber-100 text-amber-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.quantity}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => editItem(item)}
                    className="flex-1 px-4 py-2 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition-all font-medium flex items-center justify-center gap-2 group/btn"
                  >
                    <Edit2 className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                    Edit
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="flex-1 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-all font-medium flex items-center justify-center gap-2 group/btn"
                  >
                    <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
