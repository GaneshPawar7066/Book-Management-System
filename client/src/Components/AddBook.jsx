import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  Trash2,
  Calendar,
  User,
  DollarSign,
  AlignLeft,
  Book,
  RefreshCw
} from "lucide-react";

import Axiosinstance from "../../Axiosinstance";

const AddBook = () => {

  const [bookform, setBookForm] = useState({
    BookTitle: "",
    BookAuthor: "",
    Price: "",
    PublishDate: "",
    Description: ""
  });

  const [booklist, setBookList] = useState([]);
  const [selectedBookId, setSelectedBookId] = useState(null);

  /* ---------------- DATE FORMATTER (NO UI CHANGE) ---------------- */
  const formatDateForInput = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().slice(0, 10);
  };

  /* ---------------- INPUT HANDLER ---------------- */
  function handleChange(e) {
    const { name, value } = e.target;
    setBookForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  /* ---------------- ADD BOOK ---------------- */
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await Axiosinstance.post("/addbook", bookform);
      if (data?.Success) {
        alert("Book added successfully");
        getBookList();
        clearForm();
      }
    } catch (err) {
      alert("Error adding book");
    }
  }

  /* ---------------- UPDATE BOOK (MATCH BACKEND) ---------------- */
  async function handleUpdate(e) {
    e.preventDefault();
    try {
      const { data } = await Axiosinstance.put("/update", {
        Id: selectedBookId,
        ...bookform
      });

      if (data?.Success) {
        alert("Book details updated successfully");
        getBookList();
        clearForm();
      } else {
        alert("Update failed");
      }
    } catch (err) {
      alert("Update failed");
    }
  }

  /* ---------------- GET BOOK LIST ---------------- */
  async function getBookList() {
    try {
      const { data } = await Axiosinstance.get("/booklist");
      setBookList(data?.BookList || []);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getBookList();
  }, []);

  /* ---------------- DELETE BOOK ---------------- */
  async function handleDelete(id) {
    try {
      const { data } = await Axiosinstance.delete("/deletebook", {
        data: { Id: id }
      });

      if (data?.Success) {
        alert("Book deleted successfully");
        getBookList();
        clearForm();
      }
    } catch (err) {
      alert("Delete failed");
    }
  }

  /* ---------------- CLEAR FORM ---------------- */
  function clearForm() {
    setSelectedBookId(null);
    setBookForm({
      BookTitle: "",
      BookAuthor: "",
      Price: "",
      PublishDate: "",
      Description: ""
    });
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-full md:w-80 bg-white border-r border-slate-200 p-6 flex flex-col">

        <Link to="/">
          <div className="flex items-center gap-2 mb-8 text-indigo-600 font-bold cursor-pointer">
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </div>
        </Link>

        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
          Manage Collection
        </h3>

        <div className="space-y-3 overflow-y-auto h-[60vh] pr-2 custom-scrollbar">
          {booklist.map((item) => (
            <div
              key={item._id}
              onClick={() => {
                setSelectedBookId(item._id);
                setBookForm({
                  BookTitle: item.BookTitle,
                  BookAuthor: item.BookAuthor,
                  Price: item.Price,
                  PublishDate: formatDateForInput(item.PublishDate),
                  Description: item.Description
                });
              }}
              className="group p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer border-l-4 border-l-transparent hover:border-l-indigo-500"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">
                    {item.BookTitle}
                  </h4>
                  <p className="text-xs text-slate-500">{item.BookAuthor}</p>
                  <p className="text-xs text-slate-500">{item.Price}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(item._id);
                  }}
                  className="text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <button
            onClick={clearForm}
            className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-200 text-slate-500 rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all font-medium"
          >
            <RefreshCw size={18} /> Clear Selection
          </button>
        </div>
      </aside>

      {/* ================= FORM ================= */}
      <main className="flex-1 p-6 md:p-12 lg:px-24">
        <header className="mb-10">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            BOOK <span className="text-indigo-600">EDITOR</span>
          </h1>
          <p className="text-slate-500 mt-2 text-lg">
            Add a new masterpiece or update existing records.
          </p>
        </header>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-4xl shadow-2xl shadow-slate-200/60 border border-slate-100">

          {/* Book Name */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <Book size={16} className="text-indigo-500" /> Book Name
            </label>
            <input
              name="BookTitle"
              value={bookform.BookTitle}
              onChange={handleChange}
              type="text"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl"
            />
          </div>

          {/* Author */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <User size={16} className="text-indigo-500" /> Book Author
            </label>
            <input
              name="BookAuthor"
              value={bookform.BookAuthor}
              onChange={handleChange}
              type="text"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl"
            />
          </div>

          {/* Price */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <DollarSign size={16} className="text-indigo-500" /> Price
            </label>
            <input
              name="Price"
              value={bookform.Price}
              onChange={handleChange}
              type="number"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl"
            />
          </div>

          {/* Publish Date */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <Calendar size={16} className="text-indigo-500" /> Publish Date
            </label>
            <input
              type="date"
              name="PublishDate"
              value={bookform.PublishDate || ""}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl"
            />
          </div>

          {/* Description */}
          <div className="space-y-2 md:col-span-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <AlignLeft size={16} className="text-indigo-500" /> Description
            </label>
            <textarea
              name="Description"
              value={bookform.Description}
              onChange={handleChange}
              rows="4"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl resize-none"
            ></textarea>
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={selectedBookId ? handleUpdate : handleSubmit}
              className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <Save size={20} />
              {selectedBookId ? "Update Book Details" : "Save Changes"}
            </button>
          </div>

        </form>
      </main>
    </div>
  );
};

export default AddBook;




