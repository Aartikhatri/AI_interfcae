import React, { useEffect, useState } from 'react'
import { useTheme } from '../theme/ThemeContext'

type Model = { id: string, name: string, description: string }

export default function Sidebar() {
  const { theme, toggle } = useTheme()
  const [models, setModels] = useState<Model[]>([])
  const [selected, setSelected] = useState<string>('gpt-3.5')

  useEffect(() => {
    fetch('/src/data/models.json').then(r => r.json()).then(setModels)
  }, [])

  return (
    <aside className="w-full md:w-72 p-4 border-r dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">Controls</h2>
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="text-sm px-2 py-1 rounded bg-gray-200 dark:bg-gray-800 hover:scale-105 cursor-pointer"
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>

      <label className="block text-sm font-medium mb-2">Model</label>
      <select
        className="w-full p-2 rounded border cursor-pointer hover:scale-105"
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        aria-label="Model selector"
      >
        {models.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>

      <div className="mt-4">
        <h3 className="text-sm font-medium">Models info</h3>
        <ul className="mt-2 text-sm">
          {models.slice(0, 3).map((m) => (
            <li key={m.id} className="mb-2">
              <strong>{m.name}:</strong> {m.description}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}