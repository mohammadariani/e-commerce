import { useEffect, useState } from "react";
import AdminUsersTableRow from "../components/AdminUsersTableRow";
import { getAdminAllUsers } from "../api/requests/allUsers";
// import { CiMenuBurger } from "react-icons/ci";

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
  const [users, setUsers] = useState([]);
  useEffect(()=>{
    const fetchUsers = async ()=>{
      try {
        const res = await getAdminAllUsers();
        console.log(1)
        console.log(res)
        setUsers(res)

      } catch (error) {
        console.error("issue in fetching all users!")
      }
    }
    fetchUsers()
  },[])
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
    </div>
  );
};

export default AdminUsersTable;
