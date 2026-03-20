interface User {
  id: number;
  name: string;
  isActive: boolean;
  role?: string;
}


const UserList = () => {
  const users: User[] = [
    { id: 1, name: "Wendell", isActive: true, role: "Admin" },
    { id: 2, name: "Oscar", isActive: false },
    { id: 3, name: "María", isActive: true, role: "Editor" },
    { id: 4, name: "Carlos", isActive: false }
  ];

  return (
    <div>
      {users.map((user) => (
        <div key={user.id} className="border p-4 mb-2">
          <h2>{user.name}</h2>
          <p>Estado: {user.isActive ? "Activo" : "Inactivo"}</p>
          {user.role && <p>Rol: {user.role}</p>}
        </div>
      ))}
    </div>
  );
};

export default UserList;