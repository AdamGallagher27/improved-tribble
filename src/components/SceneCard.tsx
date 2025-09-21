"use client";

import React, { useState } from "react";
import SceneCardPopup from "./SceneCardPopup";
import { TreeNode } from "@/types";

interface SceneCardProps {
  data: TreeNode;
  onUpdate: (updatedData: TreeNode) => void;
}

const SceneCard: React.FC<SceneCardProps> = ({ data, onUpdate }) => {
  const { layer, id, text, title } = data;
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleCardClick = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  const handleSave = (updatedData: TreeNode) => {
    onUpdate(updatedData);
  };

  return (
    <>
      <div
        className="bg-gray-50 rounded-lg shadow-md p-6 border-2 border-gray-300 w-80 cursor-pointer hover:bg-gray-100 transition-colors"
        onClick={handleCardClick}
      >
        {title && (
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            title: {title}
          </h3>
        )}
        <h3 className="text-xl font-semibold text-gray-800 mb-3">
          Layer: {layer}
        </h3>
        <p className="text-gray-600 leading-relaxed">ID: {id}</p>
        {text && <p className="text-sm text-gray-500 mt-2 truncate">{text}</p>}
        <p className="text-sm text-gray-500 mt-2">Click to edit</p>
      </div>

      <SceneCardPopup
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        data={data}
        onSave={handleSave}
      />
    </>
  );
};

export default SceneCard;
