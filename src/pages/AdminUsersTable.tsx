import { useState } from "react";
import AdminUsersTableRow from "../components/AdminUsersTableRow";
import { CiMenuBurger } from "react-icons/ci";

const usersList = [
  {
    id: "1238912389123789128379",
    name: "Ali Mousavi",
    email: "Ali.mousavi@gmail.com",
    isAdmin: true,
  },
  {
    id: "2238912389123789128379",
    name: "مهدی حسینی",
    email: "mahdihoseini@gmail.com",
    isAdmin: false,
  },
  {
    id: "3238912389123789128379",
    name: "شاهرخ",
    email: "Example@gmail.com",
    isAdmin: false,
  },
];

const AdminUsersTable = () => {
  const [users, setUsers] = useState(usersList);

  const editUser = (id: string, field: "name" | "email", value: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id.toString() === id ? { ...user, [field]: value } : user
      )
    );
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <div>
      <div className="mt-[12px] ml-[8px] flex justify-start">
        <CiMenuBurger className="text-black" />
      </div>
      <table className="min-w-full border-collapse mt-[120px]" dir="rtl">
        <thead>
          <tr className="border-b">
            <th className="text-right">ID</th>
            <th className="text-right">نام</th>
            <th className="text-right">ایمیل</th>
            <th className="text-center">ادمین</th>
            <th className="text-center">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <AdminUsersTableRow
              key={user.id}
              id={user.id}
              name={user.name}
              email={user.email}
              isAdmin={user.isAdmin}
              editUser={editUser}
              deleteUser={deleteUser}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsersTable;
