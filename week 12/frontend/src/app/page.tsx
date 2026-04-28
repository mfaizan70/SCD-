"use client";
import { useState } from "react";

export default function TodoDashboard() {

  const [todos, setTodos] = useState([
    { id: 1, title: "Front", description: "working successfully" },
    { id: 2, title: "Sir Ahmad", description: "hello your project work" },
    { id: 3, title: "Helo", description: "group selii" },
    { id: 4, title: "Mehars", description: "My name is Sabiha Liaqat" }, 
    { id: 5, title: "Hlllo", description: "my name is" },
  ]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Add Todo Function
  const handleAddTodo = () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    const newTodo = {
      id: todos.length + 1,
      title,
      description,
    };

    setTodos([...todos, newTodo]);

    // reset
    setTitle("");
    setDescription("");
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Todo Dashboard</h1>

        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold shadow-sm"
        >
          + Add Todo
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="max-w-6xl mx-auto mb-6 bg-white p-5 rounded-lg shadow">
          
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 mr-3 rounded"
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 mr-3 rounded"
          />

          <button
            onClick={handleAddTodo}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>

        </div>
      )}

      {/* Table */}
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-5 text-sm font-bold text-gray-600 uppercase">Id</th>
              <th className="p-5 text-sm font-bold text-gray-600 uppercase">Title</th>
              <th className="p-5 text-sm font-bold text-gray-600 uppercase">Description</th>
              <th className="p-5 text-sm font-bold text-gray-600 uppercase text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {todos.map((todo) => (
              <tr key={todo.id} className="hover:bg-blue-50/50">
                
                <td className="p-5 text-gray-500">{todo.id}</td>
                <td className="p-5 font-medium text-gray-800">{todo.title}</td>
                <td className="p-5 text-gray-600">{todo.description}</td>

                <td className="p-5 text-right">
                  <div className="flex justify-end gap-3">
                    
                    <button className="px-4 py-1.5 text-sm border border-blue-200 text-blue-600 rounded-md">
                      Edit
                    </button>

                    <button className="px-4 py-1.5 text-sm border border-red-200 text-red-600 rounded-md">
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}