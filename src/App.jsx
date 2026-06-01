import { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [search, setSearch] = useState('')
  const [task, setTask] = useState([])

  const addNote = () => {
    if (title.trim() === '' || details.trim() === '') {
      alert('Please fill both title and details')
      return
    }
    
    const newNote = {
      id: Date.now(),
      title: title,
      details: details
    }
    
    // ✅ FIXED: Using spread operator correctly
    setTask(prevNotes => [...prevNotes, newNote])
    
    setTitle('')
    setDetails('')
    
    // Debug: Check if notes are being added
    console.log('Added note:', newNote)
    console.log('Total notes:', task.length + 1)
  }

  const deleteNote = (id) => {
    setTask(task.filter(note => note.id !== id))
  }

  const filteredNotes = task.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  )

  return ( 
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white lg:flex">
      <div className="lg:w-1/2 p-6 md:p-10 flex flex-col gap-5">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold">Notes App 📝</h1>
          <p className="text-gray-400 mt-2">Create and manage your notes easily.</p>
        </div>

        <input
          type="text"
          placeholder="Enter Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
        />

        <textarea
          placeholder="Write your note..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full h-40 px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none resize-none"
        />

        <button
          onClick={addNote}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-xl font-semibold hover:scale-[1.02] transition"
        >
          Add Note
        </button>
        
        {/* Debug: Show current count */}
        <div className="text-center text-gray-400 text-sm">
          Current notes in state: {task.length}
        </div>
      </div>

      <div className="lg:w-1/2 lg:border-l border-gray-700 p-6 md:p-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-4xl font-bold">Recent Notes</h1>
          <span className="bg-gray-800 px-4 py-2 rounded-lg text-sm">
            Total Notes: {task.length}
          </span>
        </div>

        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mt-5 px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
        />

        <div className="flex flex-wrap gap-5 mt-6">
          {filteredNotes.length === 0 && (
            <div className="w-full text-center py-20 text-gray-400">
              {task.length === 0 ? 'No notes yet. Add your first note! 🚀' : 'No matching notes found 🔍'}
            </div>
          )}

          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-5 w-full sm:w-[250px] min-h-[220px] flex flex-col justify-between shadow-lg hover:-translate-y-1 hover:shadow-blue-500/20 transition-all duration-300"
            >
              <div>
                <h3 className="text-xl font-bold text-white">{note.title}</h3>
                <p className="mt-3 text-sm text-gray-300 break-words">{note.details}</p>
              </div>
              <button
                onClick={() => deleteNote(note.id)}
                className="w-full mt-4 bg-red-500 hover:bg-red-600 py-2 rounded-lg font-semibold transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App