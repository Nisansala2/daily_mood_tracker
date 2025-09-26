import React from 'react'

function page() {
  return (
   <div className="min-h-screen bg-gray-100 p-6">
  <h1 className="text-3xl font-bold mb-4">Daily Mood Tracker</h1>

  <div className="mb-6">
    <h2 className="text-xl mb-2">Log Today's Mood</h2>
    <div className="flex gap-4">
      <button className="bg-yellow-400 p-4 rounded-full">😀</button>
      <button className="bg-blue-400 p-4 rounded-full">😢</button>
      <button className="bg-red-400 p-4 rounded-full">😫</button>
      <button className="bg-orange-400 p-4 rounded-full">🤩</button>
      <button className="bg-green-400 p-4 rounded-full">😌</button>
    </div>
  </div>

  <div className="mb-6">
    <h2 className="text-xl mb-2">Mood Calendar</h2>
    <div className="grid grid-cols-7 gap-2">
      {/* loop through days of the month */}
      <div className="bg-yellow-400 p-4 text-center rounded">26</div>
      <div className="bg-red-400 p-4 text-center rounded">25</div>
      {/* ... */}
    </div>
  </div>

  <div>
    <h2 className="text-xl mb-2">Mood Summary</h2>
    {/* Chart goes here */}
    <canvas id="moodChart"></canvas>
  </div>
</div>

  )
}

export default page
