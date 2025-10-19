import { useEffect, useState } from "react";
import AdminUsersTableRow from "../components/AdminUsersTableRow";
import { getAdminAllUsers } from "../api/requests/allUsers";
import HandlePagePagination from "../components/HandlePagePagination";

const AdminUsersTable = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getAdminAllUsers();
        console.log("Fetched users:", res);
        setUsers(res); 
      } catch (error) {
        console.error(" issue in fetching all users:", error);
      }
    };
    fetchUsers();
  }, []);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  const totalPages = Math.ceil(users.length / usersPerPage);

  const handleUpdateUser = (id: string, updatedData: any) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...updatedData } : user))
    );
  };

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
    <div className="w-full flex flex-col items-center mt-[50px]">
      <div className="max-w-[1500px] w-full px-4">
        <table
          className="w-full table-fixed border-separate border-spacing-y-8 text-[var(--color-black)] dark:text-[var(--color-white)]"
          dir="rtl"
        >
          <thead>
            <tr>
              <th className="text-right border-b pb-2 border-[var(--color-gray)] dark:border-[var(#3F4043)]">
                ID
              </th>
              <th className="text-right border-b pb-2 border-[var(--color-gray)] dark:border-[var(#3F4043)]">
                نام
              </th>
              <th className="text-right border-b pb-2 border-[var(--color-gray)] dark:border-[var(#3F4043)]">
                ایمیل
              </th>
              <th className="text-center border-b pb-2 border-[var(--color-gray)] dark:border-[var(#3F4043)]">
                ادمین
              </th>
              <th className="text-center border-b pb-2 border-[var(--color-gray)] dark:border-[var(#3F4043)]">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user) => (
              <AdminUsersTableRow
                key={user._id}
                id={user._id}
                name={user.username}
                email={user.email}
                isAdmin={user.isAdmin}
                editUser={editUser}
                deleteUser={deleteUser}
              />
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-6">
          <HandlePagePagination
            page={currentPage}
            totalPages={totalPages}
            handlePageChange={(newPage) => setCurrentPage(newPage)}
          />
        </div>
      )}
    </div>
  );
};

export default AdminUsersTable;
