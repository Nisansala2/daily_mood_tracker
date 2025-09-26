"use client"
import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingUp, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';

const MoodTracker = () => {
  const [currentView, setCurrentView] = useState('calendar');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showMoodModal, setShowMoodModal] = useState(false);
  type MoodType = typeof moodTypes[number];
  const [moods, setMoods] = useState<Record<string, MoodType>>({});

  const moodTypes = useMemo(() => [
    { id: 'happy', name: 'Happy', emoji: '😊', color: '#FFD93D', value: 5 },
    { id: 'excited', name: 'Excited', emoji: '🤩', color: '#FF6B35', value: 5 },
    { id: 'calm', name: 'Calm', emoji: '😌', color: '#6BCB77', value: 4 },
    { id: 'neutral', name: 'Neutral', emoji: '😐', color: '#4D96FF', value: 3 },
    { id: 'tired', name: 'Tired', emoji: '😴', color: '#9B59B6', value: 2 },
    { id: 'stressed', name: 'Stressed', emoji: '😰', color: '#FF9500', value: 2 },
    { id: 'sad', name: 'Sad', emoji: '😢', color: '#74B9FF', value: 1 },
    { id: 'angry', name: 'Angry', emoji: '😠', color: '#E74C3C', value: 1 }
  ], []);

  // Initialize with some sample data
  useEffect(() => {
    const sampleMoods: Record<string, MoodType> = {};
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateKey = date.toISOString().split('T')[0];
      const randomMood = moodTypes[Math.floor(Math.random() * moodTypes.length)];
      sampleMoods[dateKey] = randomMood;
    }
    setMoods(sampleMoods);
  }, [moodTypes]);

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const addMood = (moodType: MoodType) => {
    const dateKey = formatDate(selectedDate);
    setMoods(prev => ({
      ...prev,
      [dateKey]: moodType
    }));
    setShowMoodModal(false);
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const getChartData = () => {
    const last30Days = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateKey = formatDate(date);
      const mood = moods[dateKey];
      
      last30Days.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        fullDate: dateKey,
        mood: mood ? mood.name : null,
        value: mood ? mood.value : 0,
        color: mood ? mood.color : '#E5E5E5'
      });
    }
    
    return last30Days.filter(day => day.mood);
  };

  const getMoodDistribution = () => {
    const distribution: Record<string, number> = {};
    Object.values(moods).forEach(mood => {
      distribution[mood.name] = (distribution[mood.name] || 0) + 1;
    });

    return Object.entries(distribution).map(([name, count]) => {
      const moodType = moodTypes.find(m => m.name === name);
      return {
        name,
        count,
        emoji: moodType?.emoji || '😐',
        color: moodType?.color || '#4D96FF'
      };
    });
  };

  const getWeeklyAverage = () => {
    const weeklyData = [];
    const today = new Date();
    
    for (let week = 0; week < 4; week++) {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - (week * 7) - 6);
      
      let totalValue = 0;
      let count = 0;
      
      for (let day = 0; day < 7; day++) {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + day);
        const dateKey = formatDate(date);
        const mood = moods[dateKey];
        
        if (mood) {
          totalValue += mood.value;
          count++;
        }
      }
      
      if (count > 0) {
        weeklyData.push({
          week: `Week ${4 - week}`,
          average: Math.round((totalValue / count) * 10) / 10,
          color: totalValue / count >= 4 ? '#6BCB77' : totalValue / count >= 3 ? '#FFD93D' : '#FF6B35'
        });
      }
    }
    
    return weeklyData.reverse();
  };

  const renderCalendarView = () => {
    const days = getDaysInMonth(currentMonth);
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => {
              const newMonth = new Date(currentMonth);
              newMonth.setMonth(currentMonth.getMonth() - 1);
              setCurrentMonth(newMonth);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          
          <h2 className="text-2xl font-bold text-gray-800">
            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          
          <button
            onClick={() => {
              const newMonth = new Date(currentMonth);
              newMonth.setMonth(currentMonth.getMonth() + 1);
              setCurrentMonth(newMonth);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekDays.map(day => (
            <div key={day} className="text-center font-semibold text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => {
            if (!day) {
              return <div key={index} className="h-12"></div>;
            }

            const dateKey = formatDate(day);
            const dayMood = moods[dateKey];
            const isToday = formatDate(day) === formatDate(new Date());
            const isSelected = formatDate(day) === formatDate(selectedDate);

            return (
              <button
                key={index}
                onClick={() => {
                  setSelectedDate(day);
                  setShowMoodModal(true);
                }}
                className={`h-12 rounded-lg border-2 transition-all duration-200 hover:shadow-md relative ${
                  isSelected ? 'border-blue-500 bg-blue-50' :
                  isToday ? 'border-gray-400 bg-gray-50' :
                  'border-gray-200 hover:border-gray-300'
                }`}
                style={{
                  backgroundColor: dayMood ? `${dayMood.color}20` : undefined
                }}
              >
                <div className="text-sm font-medium text-gray-700">
                  {day.getDate()}
                </div>
                {dayMood && (
                  <div className="absolute top-0 right-0 text-xs">
                    {dayMood.emoji}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          {moodTypes.map(mood => (
            <div key={mood.id} className="flex items-center space-x-1 text-sm text-gray-600">
              <span>{mood.emoji}</span>
              <span>{mood.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTrendChart = () => {
    const data = getChartData();
    
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Mood Trend (Last 30 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  const moodType = moodTypes.find(m => m.name === data.mood);
                  return (
                    <div className="bg-white p-3 border rounded-lg shadow-lg">
                      <p className="font-medium">{label}</p>
                      <p className="flex items-center space-x-2">
                        <span>{moodType?.emoji}</span>
                        <span>{data.mood}</span>
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#4D96FF" 
              strokeWidth={3}
              dot={{ fill: '#4D96FF', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  };

  const renderWeeklyChart = () => {
    const data = getWeeklyAverage();
    
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Weekly Average</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis domain={[0, 5]} />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white p-3 border rounded-lg shadow-lg">
                      <p className="font-medium">{label}</p>
                      <p>Average: {payload[0].value}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="average" fill="#6BCB77" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  const renderMoodDistribution = () => {
    const data = getMoodDistribution();
    
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Mood Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="count"
              label={({ name, emoji, count }) => `${emoji} ${name}: ${count}`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white p-3 border rounded-lg shadow-lg">
                      <p className="flex items-center space-x-2">
                        <span>{data.emoji}</span>
                        <span className="font-medium">{data.name}</span>
                      </p>
                      <p>Count: {data.count}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Daily Mood Tracker 🧠✨
          </h1>
          <p className="text-gray-600">Track your emotions and discover patterns in your mood</p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-1 shadow-lg">
            <button
              onClick={() => setCurrentView('calendar')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                currentView === 'calendar' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Calendar size={16} />
              <span>Calendar</span>
            </button>
            <button
              onClick={() => setCurrentView('trends')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                currentView === 'trends' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <TrendingUp size={16} />
              <span>Trends</span>
            </button>
            <button
              onClick={() => setCurrentView('analytics')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                currentView === 'analytics' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 size={16} />
              <span>Analytics</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        {currentView === 'calendar' && renderCalendarView()}
        
        {currentView === 'trends' && (
          <div className="space-y-6">
            {renderTrendChart()}
            {renderWeeklyChart()}
          </div>
        )}
        
        {currentView === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {renderMoodDistribution()}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Mood Insights</h3>
              <div className="space-y-4">
                {getMoodDistribution()
                  .sort((a, b) => b.count - a.count)
                  .slice(0, 3)
                  .map((mood, index) => (
                  <div key={mood.name} className="flex items-center justify-between p-3 rounded-lg" 
                       style={{ backgroundColor: `${mood.color}20` }}>
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{mood.emoji}</span>
                      <div>
                        <p className="font-medium text-gray-800">{mood.name}</p>
                        <p className="text-sm text-gray-600">
                          {index === 0 ? 'Most frequent mood' : `${index + 1}${index === 1 ? 'nd' : 'rd'} most frequent`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800">{mood.count}</p>
                      <p className="text-sm text-gray-600">days</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mood Selection Modal */}
        {showMoodModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                How are you feeling on {selectedDate.toLocaleDateString()}?
              </h3>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {moodTypes.map(mood => (
                  <button
                    key={mood.id}
                    onClick={() => addMood(mood)}
                    className="p-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-md hover:scale-105"
                    style={{ backgroundColor: `${mood.color}20` }}
                  >
                    <div className="text-3xl mb-2">{mood.emoji}</div>
                    <div className="text-sm font-medium text-gray-700">{mood.name}</div>
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setShowMoodModal(false)}
                className="w-full py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Stats Footer */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{Object.keys(moods).length}</div>
            <div className="text-sm text-gray-600">Days Tracked</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {getMoodDistribution().length > 0 ? getMoodDistribution().sort((a, b) => b.count - a.count)[0]?.emoji : '😊'}
            </div>
            <div className="text-sm text-gray-600">Most Common Mood</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Object.keys(moods).length > 0 ? Math.round(Object.values(moods).reduce((sum, mood) => sum + mood.value, 0) / Object.keys(moods).length * 10) / 10 : 0}
            </div>
            <div className="text-sm text-gray-600">Average Mood Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;