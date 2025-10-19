import { useEffect, useState } from "react";
import AdminUsersTableRow from "../components/AdminUsersTableRow";
import { getAdminAllUsers } from "../api/requests/allUsers";
import HandlePagePagination from "../components/HandlePagePagination";
import { deleteUserApi } from "../api/requests/deleteUser";
import toast from "react-hot-toast";

const AdminUsersTable = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  const fetchUsers = async () => {
    try {
      const res = await getAdminAllUsers();
      setUsers(res);
    } catch (error) {
      console.error("❌ issue in fetching all users:", error);
      toast.error("خطا در دریافت کاربران!");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const deleteUser = async (id: string, isAdmin: boolean) => {
    if (isAdmin) {
      toast.error("❌ حذف کاربر ادمین مجاز نیست!");
      return;
    }

    try {
      setUsers((prev) => prev.filter((user) => user._id !== id));

      const res = await deleteUserApi(id);

      toast.success("✅ کاربر با موفقیت حذف شد!");

      console.log("Deleted user:", res);

    } catch (error) {
      console.error("❌ Error deleting user:", error);
      toast.error("خطا در حذف کاربر!");
      fetchUsers();
    }
  };

  const changeRole = (id:string)=>{
    
  }

  return (
    <div className="w-full flex flex-col items-center mt-[50px]">
      <div className="max-w-[1500px] w-full px-4">
        <table
          className="w-full table-fixed border-separate border-spacing-y-8 text-[var(--color-black)] dark:text-[var(--color-white)]"
          dir="rtl"
        >
          <thead>
            <tr>
              <th className="text-right border-b pb-2 border-[var(--color-gray)]">ID</th>
              <th className="text-right border-b pb-2 border-[var(--color-gray)]">نام</th>
              <th className="text-right border-b pb-2 border-[var(--color-gray)]">ایمیل</th>
              <th className="text-center border-b pb-2 border-[var(--color-gray)]">ادمین</th>
              <th className="text-center border-b pb-2 border-[var(--color-gray)]">عملیات</th>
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
                editUser={() => {}}
                deleteUser={() => deleteUser(user._id, user.isAdmin)}
                changeRole = {()=>changeRole(user._id)}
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
