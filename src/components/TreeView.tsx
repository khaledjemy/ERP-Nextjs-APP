"use client";

import React, { useState } from "react";
import {
  FaFolder,
  FaFolderOpen,
  FaFile,
  FaTrash,
  FaEdit,
  FaPlus,
} from "react-icons/fa";

export interface TreeNode {
  id: string;
  text: string;
  children?: TreeNode[];
  type?: string;
}

interface TreeProps {
  data: TreeNode[];
  onSelect?: (node: TreeNode) => void;
  enableSelect?: boolean;
  enableToggle?: boolean;
  enableIcons?: boolean;
  enableHover?: boolean;
  enableSearch?: boolean;
  enableDragDrop?: boolean;
  enableRename?: boolean;
  enableDelete?: boolean;
  enableAdd?: boolean;
  indent?: number;
  height?: number;
  childOnly?: boolean; 
  rootOnly?: boolean;  
}

const TreeComponent: React.FC<TreeProps> = ({
  data,
  onSelect,
  enableSelect = true,
  enableToggle = true,
  enableIcons = true,
  enableHover = true,
  enableSearch = true,
  enableDragDrop = true,
  enableRename = true,
  enableDelete = true,
  enableAdd = true,
  indent = 18,
  height = 500,
  childOnly = true,
  rootOnly = false,  
}) => {
  const [openNodes, setOpenNodes] = useState<Set<string>>(new Set());
  const [treeData, setTreeData] = useState<TreeNode[]>(data);
  const [searchTerm, setSearchTerm] = useState("");
  const [visible, setVisible] = useState(true); // 👈 حالة إظهار/إخفاء الشجرة

  const toggleNode = (id: string) => {
    if (!enableToggle) return;
    setOpenNodes((prev) => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  const handleRename = (id: string) => {
    const newName = prompt("أدخل الاسم الجديد:");
    if (!newName) return;
    const updateNode = (nodes: TreeNode[]): TreeNode[] =>
      nodes.map((n) =>
        n.id === id ? { ...n, text: newName } : { ...n, children: n.children ? updateNode(n.children) : [] }
      );
    setTreeData(updateNode(treeData));
  };

  const handleDelete = (id: string) => {
    const removeNode = (nodes: TreeNode[]): TreeNode[] =>
      nodes.filter((n) => n.id !== id)
        .map((n) => ({ ...n, children: n.children ? removeNode(n.children) : [] }));
    setTreeData(removeNode(treeData));
  };

  const handleAdd = (parentId: string) => {
    const nodeName = prompt("اسم العنصر الجديد:");
    if (!nodeName) return;
    const addNode = (nodes: TreeNode[]): TreeNode[] =>
      nodes.map((n) => {
        if (n.id === parentId) {
          const newChild: TreeNode = {
            id: `${parentId}-${Date.now()}`,
            text: nodeName,
          };
          return {
            ...n,
            children: [...(n.children || []), newChild],
          };
        }
        return { ...n, children: n.children ? addNode(n.children) : [] };
      });
    setTreeData(addNode(treeData));
    setOpenNodes((prev) => new Set(prev).add(parentId));
  };

  const filteredData = searchTerm
    ? treeData.filter((node) => node.text.toLowerCase().includes(searchTerm.toLowerCase()))
    : treeData;

  const renderTree = (nodes: TreeNode[], depth = 0) => {
    return nodes.map((node) => {
      const isOpen = openNodes.has(node.id);
      const hasChildren = node.children && node.children.length > 0;

      return (
        <div key={node.id}>
          <div
            className="d-flex align-items-center my-1 px-2 py-1 rounded"
            style={{
              marginRight: depth * indent,
              backgroundColor: "#fff",
              transition: "background 0.3s",
              cursor: enableSelect ? "pointer" : "default",

            }}
            onClick={() => (hasChildren && enableToggle ? toggleNode(node.id) : null)}
            onMouseEnter={(e) =>
              enableHover && (e.currentTarget.style.backgroundColor = "#8eccf5ff") 
            }
            onMouseLeave={(e) =>
              enableHover && (e.currentTarget.style.backgroundColor = "#fff")
            }
          >
            {enableIcons && (
              <span className="mx-3 fs-1">
                {hasChildren ? (
                  isOpen ? (
                    <FaFolderOpen className="fs-1" color="#3180f7ff" />
                  ) : (
                    <FaFolder className="fs-1" color="#3180f7ff" />
                  )
                ) : (
                  <FaFile className="fs-1" color="#999" />
                )}
              </span>
            )}

            {/* 👈 double-click للاختيار */}
            <span
              id={node.id}
              style={{ flex: 1 }}
              onDoubleClick={() => {
                if (!enableSelect) return;
                if (rootOnly && depth !== 0) return;
                if (childOnly && node.children && node.children.length > 0) return;

                onSelect?.(node);
                setVisible(false); // 👈 إخفاء الشجرة بعد الاختيار
              }}
            >
              {node.text}
            </span>

            {enableAdd && (
              <FaPlus
                className="mx-2 text-success"
                onClick={() => handleAdd(node.id)}
                title="إضافة فرع جديد"
              />
            )}
            {enableRename && (
              <FaEdit
                className="mx-2 text-primary"
                onClick={() => handleRename(node.id)}
                title="إعادة تسمية"
              />
            )}
            {enableDelete && (
              <FaTrash
                className="mx-2 text-danger"
                onClick={() => handleDelete(node.id)}
                title="حذف"
              />
            )}
          </div>

          {hasChildren && isOpen && (
            <div>{renderTree(node.children!, depth + 1)}</div>
          )}
        </div>
      );
    });
  };

  if (!visible) return null; // 👈 إخفاء الشجرة بالكامل بعد الاختيار

  return (
    <div
      className="shadow-sm p-0 m-0 overflow-y-scroll border"
      style={{
        padding: 10,
        width: "100%",
        height: height,
        background: "#fff",
        zIndex: 9999
      }}
    >
      {enableSearch && (
        <input
          type="text"
          className="form-control mb-2"
          placeholder="🔍 بحث..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      )}
      {renderTree(filteredData)}
    </div>
  );
};

export default TreeComponent;
