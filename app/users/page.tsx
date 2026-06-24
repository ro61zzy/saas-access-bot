"use client";

import { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  role: "User" | "Admin";
  status: "Active" | "Disabled";
};

export default function UsersPage() {
    const [name, setName] = useState("");
const [email, setEmail] = useState("");
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "Rose",
      email: "rose@test.com",
      role: "User",
      status: "Active",
    },
    {
      id: 2,
      name: "John",
      email: "john@test.com",
      role: "Admin",
      status: "Active",
    },
  ]);

  return (
    <div className="max-w-4xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">
        Users
      </h1>

      <div className="space-y-4 mb-8">
  <input
    placeholder="Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="border p-2 mr-2"
  />

  <input
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="border p-2 mr-2"
  />

  <button
    className="bg-blue-500 text-white px-4 py-2"
    onClick={() => {
      setUsers([
        ...users,
        {
          id: Date.now(),
          name,
          email,
          role: "User",
          status: "Active",
        },
      ]);

      setName("");
      setEmail("");
    }}
  >
    Invite User
  </button>
</div>

      <table className="w-full border">
        <thead>
          <tr className="border-b">
  <th>Name</th>
  <th>Email</th>
  <th>Role</th>
  <th>Status</th>
  <th>Actions</th>
</tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b">
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.status}</td>
              <td>
  <button
    className="bg-green-500 text-white px-2 py-1 mr-2"
    onClick={() => {
      setUsers(
        users.map((u) =>
          u.id === user.id
            ? { ...u, role: "Admin" }
            : u
        )
      );
    }}
  >
    Promote
  </button>
  <button
  className="bg-red-500 text-white px-2 py-1"
  onClick={() => {
    setUsers(
      users.map((u) =>
        u.id === user.id
          ? { ...u, status: "Disabled" }
          : u
      )
    );
  }}
>
  Disable
</button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}