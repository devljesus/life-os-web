import { useState, useEffect } from 'react';

function App() {
  // 1. CARGA INICIAL: Buscamos si hay algo guardado en el navegador
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('lifeos-goals');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Estudiar 2 horas de React', category: 'Dev', completed: false },
      { id: 2, text: 'Entrenamiento físico', category: 'Fitness', completed: false }
    ];
  });

  const [newGoal, setNewGoal] = useState('');
  const [category, setCategory] = useState('Dev');
  const [filter, setFilter] = useState('All');

  // 2. PERSISTENCIA: Cada vez que 'goals' cambie, guardamos en localStorage
  useEffect(() => {
    localStorage.setItem('lifeos-goals', JSON.stringify(goals));
  }, [goals]);

  // LÓGICA DE PROGRESO
  const completedCount = goals.filter(g => g.completed).length;
  const progressPercent = goals.length > 0 ? Math.round((completedCount / goals.length) * 100) : 0;

  const toggleGoal = (id) => {
    setGoals(goals.map(goal => goal.id === id ? { ...goal, completed: !goal.completed } : goal));
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    setGoals([{ id: Date.now(), text: newGoal, category, completed: false }, ...goals]);
    setNewGoal('');
  };

  // FILTRADO DE LISTA
  const filteredGoals = goals.filter(g => filter === 'All' || g.category === filter);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        
        {/* HEADER & BARRA DE PROGRESO */}
        <header className="mb-8 border-b border-gray-800 pb-6">
          <h1 className="text-4xl font-black bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">LifeOS Pro</h1>
          <div className="mt-6 bg-gray-800 h-4 rounded-full overflow-hidden border border-gray-700">
            <div 
              className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <p className="text-right text-xs mt-2 font-bold text-gray-400 uppercase tracking-widest">Progreso del día: {progressPercent}%</p>
        </header>

        {/* FORMULARIO */}
        <form onSubmit={addGoal} className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-3">
          <input 
            className="md:col-span-2 bg-gray-800 border border-gray-700 p-3 rounded-xl focus:border-blue-500 outline-none"
            value={newGoal} onChange={(e) => setNewGoal(e.target.value)} placeholder="Nueva meta..."
          />
          <select 
            className="bg-gray-800 border border-gray-700 p-3 rounded-xl text-gray-400"
            value={category} onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Dev">💻 Dev</option>
            <option value="Fitness">💪 Fitness</option>
            <option value="Finanzas">💰 Finanzas</option>
          </select>
          <button className="bg-blue-600 font-bold rounded-xl hover:bg-blue-500 transition-all">Agregar</button>
        </form>

        {/* FILTROS RÁPIDOS */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['All', 'Dev', 'Fitness', 'Finanzas'].map(f => (
            <button 
              key={f} onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                filter === f ? 'bg-white text-black border-white' : 'bg-gray-800 text-gray-400 border-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* LISTA FILTRADA */}
        <div className="space-y-3">
          {filteredGoals.map(goal => (
            <div key={goal.id} className="flex items-center justify-between p-4 bg-gray-800/50 border border-gray-700 rounded-xl group">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => toggleGoal(goal.id)}
                  className={`w-6 h-6 rounded-md border-2 transition-all ${goal.completed ? 'bg-emerald-500 border-emerald-500' : 'border-gray-600'}`}
                >
                  {goal.completed && '✓'}
                </button>
                <span className={`${goal.completed ? 'line-through text-gray-600' : 'text-gray-100 font-medium'}`}>{goal.text}</span>
              </div>
              <button onClick={() => deleteGoal(goal.id)} className="text-gray-700 group-hover:text-red-500 transition-colors">✕</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;