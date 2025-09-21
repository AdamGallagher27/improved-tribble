"use client";

import React, { useState, useEffect } from "react";
import { TreeNode, ResponseOption } from "@/types";
import { v4 as uuidv4 } from "uuid";
import { getAllSceneNames } from "../utils/tree";

interface SceneCardPopupProps {
  isOpen: boolean;
  onClose: () => void;
  data: TreeNode;
  onSave: (updatedData: TreeNode) => void;
}

const SceneCardPopup: React.FC<SceneCardPopupProps> = ({
  isOpen,
  onClose,
  data,
  onSave,
}) => {
  // Single state variable for all form data
  const [formData, setFormData] = useState<TreeNode>(data);
  const [sceneNames, setSceneNames] = useState<string[]>([]);

  useEffect(() => {
    setFormData(data);
    setSceneNames(getAllSceneNames(data));
  }, [data]);

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const addResponseOption = () => {
    const newOption: ResponseOption = {
      id: uuidv4(),
      text: "",
      action: "changeScene",
    };
    setFormData((prev) => ({
      ...prev,
      responseOptions: [...(prev.responseOptions || []), newOption],
    }));
  };

  const updateResponseOption = (
    index: number,
    field: keyof ResponseOption,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      responseOptions:
        prev.responseOptions?.map((option, i) =>
          i === index ? { ...option, [field]: value } : option
        ) || [],
    }));
  };

  const removeResponseOption = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      responseOptions:
        prev.responseOptions?.filter((_, i) => i !== index) || [],
    }));
  };

  const updateField = (field: keyof TreeNode, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Edit Scene</h2>
          <button
            onClick={onClose}
            className="text-2xl font-bold text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Scene Title */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Scene Title
            </label>
            <textarea
              value={formData.title || ""}
              onChange={(e) => updateField("title", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded"
              rows={4}
              placeholder="Enter scene title..."
            />
          </div>
          {/* Scene Text */}
          <div>
            <label className="block text-sm font-medium mb-2">Scene Text</label>
            <textarea
              value={formData.text || ""}
              onChange={(e) => updateField("text", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded"
              rows={4}
              placeholder="Enter scene text..."
            />
          </div>

          {/* Allow Options Toggle */}
          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.allowOptions}
                onChange={(e) => updateField("allowOptions", e.target.checked)}
                className="h-4 w-4"
              />
              <span className="text-sm font-medium">
                Allow Response Options
              </span>
            </label>
          </div>

          {/* Response Options or Default Target */}
          {formData.allowOptions ? (
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-medium">Response Options</h3>
                <button
                  onClick={addResponseOption}
                  className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                >
                  Add Option
                </button>
              </div>

              <div className="space-y-3">
                {(formData.responseOptions || []).map((option, index) => (
                  <div
                    key={option.id}
                    className="p-3 border border-gray-300 rounded"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">
                        Option {index + 1}
                      </span>
                      <button
                        onClick={() => removeResponseOption(index)}
                        className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="space-y-2">
                      <input
                        type="text"
                        value={option.text}
                        onChange={(e) =>
                          updateResponseOption(index, "text", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                        placeholder="Option text..."
                      />

                      <select
                        value={option.action}
                        onChange={(e) =>
                          updateResponseOption(index, "action", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      >
                        <option value="changeScene">Change Scene</option>
                        <option value="changeStat">Change Statistic</option>
                        <option value="endGame">End Game</option>
                        <option value="goToMenu">Go to Menu</option>
                      </select>

                      {option.action === "changeScene" && (
                        <select
                          value={option.targetId || ""}
                          onChange={(e) =>
                            updateResponseOption(
                              index,
                              "targetId",
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded"
                        >
                          <option value="">Select a scene...</option>
                          {sceneNames.map((sceneName) => (
                            <option key={sceneName} value={sceneName}>
                              {sceneName}
                            </option>
                          ))}
                        </select>
                      )}

                      {option.action === "changeStat" && (
                        <>
                          <input
                            type="text"
                            value={option.statName || ""}
                            onChange={(e) =>
                              updateResponseOption(
                                index,
                                "statName",
                                e.target.value
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded"
                            placeholder="Statistic Name..."
                          />
                          <input
                            type="number"
                            value={option.statValue || ""}
                            onChange={(e) =>
                              updateResponseOption(
                                index,
                                "statValue",
                                e.target.value
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded"
                            placeholder="New Statistic Value..."
                          />
                        </>
                      )}
                    </div>
                  </div>
                ))}

                {(formData.responseOptions || []).length === 0 && (
                  <p className="text-gray-500 italic text-sm">
                    No response options defined
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium mb-2">
                Default Target Scene
              </label>
              <select
                value={formData.noOptionAllowedTargetID || ""}
                onChange={(e) =>
                  updateField("noOptionAllowedTargetID", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded"
              >
                <option value="">Select a scene...</option>
                {sceneNames.map((sceneName) => (
                  <option key={sceneName} value={sceneName}>
                    {sceneName}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SceneCardPopup;
