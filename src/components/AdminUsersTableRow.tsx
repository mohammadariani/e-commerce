import React, { useState } from "react";
import { BiEditAlt } from "react-icons/bi";
import { FaCheck } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";

interface AdminUsersTableRowProps {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  editUser: (id: string, field: "name" | "email", value: string) => void;
  deleteUser: (id: string) => void;
}

const AdminUsersTableRow = ({
  id,
  name,
  email,
  isAdmin,
  editUser,
  deleteUser,
}: AdminUsersTableRowProps) => {
  const [editingField, setEditingField] = useState<"name" | "email" | null>(
    null
  );
  const [fieldValue, setFieldValue] = useState("");

  const startEdit = (field: "name" | "email") => {
    setEditingField(field);
    setFieldValue(field === "name" ? name : email);
  };

  const cancelEdit = () => {
    setEditingField(null);
    setFieldValue("");
  };

  const saveEdit = () => {
    if (!editingField || fieldValue.trim() === "") return;
    editUser(id, editingField, fieldValue.trim());
    setEditingField(null);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") cancelEdit();
  };

  return (
    <tr>
      <td>{id}</td>
      <td>
        {editingField === "name" ? (
          <div className="flex items-center gap-2">
            <input
              value={fieldValue}
              onChange={(e) => setFieldValue(e.target.value)}
              onKeyDown={onKeyDown}
              className="border px-2 py-1 rounded w-48"
            />
            <button onClick={saveEdit} title="save" className="text-green-500">
              <FaCheck />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span>{name}</span>
            <button onClick={() => startEdit("name")} title="edit name">
              <BiEditAlt />
            </button>
          </div>
        )}
      </td>
      <td>
        {editingField === "email" ? (
          <div className="flex items-center gap-2">
            <input
              value={fieldValue}
              onChange={(e) => setFieldValue(e.target.value)}
              onKeyDown={onKeyDown}
              className="border px-2 py-1 rounded w-64"
            />
            <button onClick={saveEdit} title="save" className="text-green-500">
              <FaCheck />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span>{email}</span>
            <button onClick={() => startEdit("email")} title="edit email">
              <BiEditAlt />
            </button>
          </div>
        )}
      </td>
      <td className="text-center">{isAdmin ? "✅" : "❌"}</td>
      <td>
        <button
          className="text-center"
          title="delete row"
          onClick={() => deleteUser(id)}
        >
          <FaTrashCan />
        </button>
      </td>
    </tr>
  );
};

export default AdminUsersTableRow;
