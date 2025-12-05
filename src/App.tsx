import React from 'react'
import Sidebar from './ui/Sidebar'
import ChatPanel from './ui/ChatPanel'
import Temperature from './ui/Temperature';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 p-4">
        <div className="flex flex-wrap md:justify-between mb-4">
          <h1 className="text-2xl font-semibold ">AI Interface Prototype</h1>
          <div className="w-full md:w-auto">
            <Temperature />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="lg:col-span-2 flex flex-wrap gap-4 justify-center">
            <div className="w-full max-w-4xl">
              <ChatPanel />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}