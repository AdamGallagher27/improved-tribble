"use client";

import React, { useState, useEffect } from "react";
import {
  Statistic,
  loadStatistics,
  saveStatistics,
  addStatistic,
  updateStatistic,
  deleteStatistic,
} from "../utils/statistics";

const StatisticsEditor = () => {
  const [statistics, setStatistics] = useState<Statistic[]>([]);
  const [loading, setLoading] = useState(true);
  const [newStatName, setNewStatName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<string>("");

  useEffect(() => {
    const loadData = async () => {
      const stats = await loadStatistics();
      setStatistics(stats);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleSave = async (newStats: Statistic[]) => {
    setStatistics(newStats);
    await saveStatistics(newStats);
  };

  const handleAddStat = async () => {
    if (!newStatName.trim()) return;

    const newStats = addStatistic(statistics, newStatName.trim());
    await handleSave(newStats);
    setNewStatName("");
  };

  const handleUpdateStat = async (id: string, updates: Partial<Statistic>) => {
    const newStats = updateStatistic(statistics, id, updates);
    await handleSave(newStats);
  };

  const handleDeleteStat = async (id: string) => {
    const newStats = deleteStatistic(statistics, id);
    await handleSave(newStats);
  };

  const startEditing = (stat: Statistic) => {
    setEditingId(stat.id);
    setEditingValue(String(stat.value));
  };

  const saveEdit = async () => {
    if (!editingId) return;

    const numericValue = parseFloat(editingValue) || 0;
    await handleUpdateStat(editingId, { value: numericValue });
    setEditingId(null);
    setEditingValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingValue("");
  };

  const renderValueInput = (stat: Statistic) => {
    if (editingId === stat.id) {
      return (
        <div className="flex gap-2">
          <input
            type="number"
            value={editingValue}
            onChange={(e) => setEditingValue(e.target.value)}
            className="px-2 py-1 border border-gray-300 rounded text-sm"
          />
          <button
            onClick={saveEdit}
            className="px-2 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
          >
            Save
          </button>
          <button
            onClick={cancelEdit}
            className="px-2 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      );
    }

    return (
      <div className="flex gap-2">
        <span className="px-2 py-1 bg-gray-100 rounded text-sm min-w-20">
          {stat.value}
        </span>
        <button
          onClick={() => startEditing(stat)}
          className="px-2 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
        >
          Edit
        </button>
      </div>
    );
  };

  if (loading) {
    return <div className="p-4">Loading statistics...</div>;
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Statistics Editor</h2>

      <div className="mb-6 p-4 border border-gray-300 rounded">
        <h3 className="text-lg font-semibold mb-3">Add New Statistic</h3>
        <div className="flex gap-4 items-end">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={newStatName}
              onChange={(e) => setNewStatName(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded"
              placeholder="Enter statistic name"
            />
          </div>
          <button
            onClick={handleAddStat}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Add Statistic
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">
          Statistics ({statistics.length})
        </h3>
        {statistics.length === 0 ? (
          <p className="text-gray-500 italic">No statistics defined yet.</p>
        ) : (
          statistics.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center justify-between p-3 border border-gray-300 rounded"
            >
              <div className="flex items-center gap-4">
                <div>
                  <span className="font-medium">{stat.name}</span>
                  <span className="ml-2 text-sm text-gray-500">(number)</span>
                </div>
                {renderValueInput(stat)}
              </div>
              <button
                onClick={() => handleDeleteStat(stat.id)}
                className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StatisticsEditor;
