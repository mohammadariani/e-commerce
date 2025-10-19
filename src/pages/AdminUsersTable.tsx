import { useEffect, useState } from "react";
import AdminUsersTableRow from "../components/AdminUsersTableRow";
import { getAllUsers } from "../api/requests/AdminUsers";
import toast from "react-hot-toast";
// import { CiMenuBurger } from "react-icons/ci";

// const usersList = [
//   {
//     id: "1238912389123789128379",
//     name: "Ali Mousavi",
//     email: "Ali.mousavi@gmail.com",
//     isAdmin: true,
//   },
//   {
//     id: "2238912389123789128379",
//     name: "مهدی حسینی",
//     email: "mahdihoseini@gmail.com",
//     isAdmin: false,
//   },
//   {
//     id: "3238912389123789128379",
//     name: "شاهرخ",
//     email: "Example@gmail.com",
//     isAdmin: false,
//   },
// ];

const AdminUsersTable = () => {
  // const [users, setUsers] = useState(usersList);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await getAllUsers();
        setAllUsers(users.data);
      } catch (error) {
        console.error("have error in fetching users:", error);
        toast.error("خطا در دریافت کاربران ⚠️");
      }
    };
    fetchUsers();
  }, []);
  // if (loading)
  //   return (
  //     <div className="min-h-screen flex items-center justify-center text-gray-300">
  //       در حال بارگذاری کاربران...
  //     </div>
  //   );

  if (!allUsers || allUsers.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-300">
        هنوز کاربری ثبت نشده است
      </div>
    );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = allUsers.slice(indexOfFirstUser, indexOfLastUser);

  const totalPages = Math.ceil(allUsers.length / usersPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleUpdateUser = (id, updatedData) => {
    setAllUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...updatedData } : user))
    );
  };

  // const editUser = (id: string, field: "name" | "email", value: string) => {
  //   setUsers((prev) =>
  //     prev.map((user) =>
  //       user.id.toString() === id ? { ...user, [field]: value } : user
  //     )
  //   );
  // };

  // const deleteUser = (id: string) => {
  //   setUsers((prev) => prev.filter((user) => user.id !== id));
  // };

  return (
    <div className="w-full flex items-start justify-center mt-[50px]">
      <div className="max-w-[1500px] w-full px-4">
        {/* <div className=" flex justify-end ">
          <CiMenuBurger className="text-black dark:text-[var(--color-white)] bg-[#E6E8EB] dark:bg-[#151515] w-[40px] h-[40px] p-2 rounded-xl cursor-pointer" />
        </div> */}
        <table
          className="w-full  table-fixed border-separate border-spacing-y-8 text-[var(--color-black)] dark:text-[var(--color-white)]"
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
                key={user.id}
                id={user.id}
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
    </div>
  );
};

export default AdminUsersTable;
