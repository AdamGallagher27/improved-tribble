"use client";

import React, { useState, useEffect } from "react";
import SceneCard from "./SceneCard";
import {
  addNodeToTree,
  removeNodeFromTree,
  createDefaultTree,
  saveTree,
  loadTree,
} from "../utils/tree";
import { TreeNode } from "@/types";

const SceneTree = () => {
  const [data, setData] = useState<TreeNode[]>(createDefaultTree());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeTree = async () => {
      const treeData = await loadTree();
      if (treeData) {
        setData(treeData);
      }
      setLoading(false);
    };

    initializeTree();
  }, []);

  const addNode = async (parentId: string, layer: number) => {
    const newData = addNodeToTree(data, parentId, layer);
    setData(newData);
    await saveTree(newData);
  };

  const removeNode = async (nodeId: string) => {
    const newData = removeNodeFromTree(data, nodeId);
    setData(newData);
    await saveTree(newData);
  };

  const updateNode = async (updatedNode: TreeNode) => {
    const updateNodeInTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.map((node) => {
        if (node.id === updatedNode.id) {
          return updatedNode;
        }
        if (node.children) {
          return {
            ...node,
            children: updateNodeInTree(node.children),
          };
        }
        return node;
      });
    };

    const newData = updateNodeInTree(data);
    setData(newData);
    await saveTree(newData);
  };

  const renderNode = (node: TreeNode, layer: number = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isRoot = layer === 0;

    return (
      <div key={node.id}>
        <div className={`${layer === 0 ? "flex justify-center" : ""} mb-20`}>
          <div className="relative">
            <SceneCard data={node} onUpdate={updateNode} />

            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
              <button
                onClick={() => addNode(node.id, layer)}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
              >
                Add Child
              </button>
              {!isRoot && (
                <button
                  onClick={() => removeNode(node.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        {hasChildren && (
          <div className="flex flex-wrap justify-center gap-8 mt-4">
            {node.children!.map((child) => (
              <div key={child.id} className="flex-shrink-0">
                {renderNode(child, layer + 1)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center">
      {data.map((node) => renderNode(node))}
    </div>
  );
};

export default SceneTree;
