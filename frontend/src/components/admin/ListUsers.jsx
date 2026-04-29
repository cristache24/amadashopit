import React, { useEffect } from "react";
import Loader from "../layout/Loader";
import { toast } from "react-hot-toast";
import { MDBDataTable } from "mdbreact";
import { Link } from "react-router-dom";
import MetaData from "../layout/MetaData";
import AdminLayout from "../layout/AdminLayout";

import {
  useDeleteUserMutation,
  useGetAdminUsersQuery,
} from "../../redux/api/userApi";

const ListUsers = () => {
  const { data, isLoading, error } = useGetAdminUsersQuery();
  const [
    deleteUser,
    { error: deleteError, isLoading: isDeleteLoading, isSuccess },
  ] = useDeleteUserMutation();
  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Something went wrong");
    }
    if (deleteError) {
      toast.error(deleteError?.data?.message || "Something went wrong");
    }
    if (isSuccess) {
      toast.success("User deleted");
    }
  }, [error, deleteError, isSuccess]);

  const deleteUserHandler = (id) => {
    deleteUser(id);
  };
  const setUsers = () => {
    const users = {
      columns: [
        { label: "ID", field: "id", sort: "asc" },
        { label: "Name", field: "name", sort: "asc" },
        { label: "email", field: "email", sort: "asc" },
        { label: "role", field: "role", sort: "asc" },
        { label: "Actions", field: "actions" },
      ],
      rows: [],
    };
    console.log("Users from API:", data);
    data?.user?.forEach((user) => {
      users.rows.push({
        id: user?._id,
        name: user?.name,
        email: user?.email,
        role: user?.role,
        actions: (
          <>
            <Link
              to={`/admin/users/${user?._id}`}
              className="btn btn-outline-primary"
            >
              <i className="fa fa-pencil"></i>
            </Link>

            <button
              className="btn btn-outline-danger ms-2"
              onClick={() => deleteUserHandler(user?._id)}
              disabled={isDeleteLoading}
            >
              <i className="fa fa-trash"></i>
            </button>
          </>
        ),
      });
    });

    return users;
  };

  const handleDelete = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      // Call delete function here (you need to implement it in your Redux slice)
      toast.success("Product deleted successfully");
    }
  };

  if (isLoading) return <Loader />;

  return (
    <AdminLayout>
      <MetaData title="All Users" />
      <h1 className="my-5">{data?.user?.length} Users</h1>
      <MDBDataTable data={setUsers()} className="px-3" bordered striped hover />
    </AdminLayout>
  );
};

export default ListUsers;
