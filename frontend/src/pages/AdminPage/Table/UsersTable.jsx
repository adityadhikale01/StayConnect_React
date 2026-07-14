import "./UsersTable.css";

function UsersTable({ users }) {
    return (
        <section className="table-card">

            <div className="table-header">
                <h2>Users</h2>
                <span>{users.length} Registered Users</span>
            </div>

            <div className="table-wrapper">

                <table className="users-table">

                    <thead>

                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined</th>
                        </tr>

                    </thead>

                    <tbody>

                        {users.map((user) => (

                            <tr key={user._id}>

                                <td data-label="User">

                                    <div className="user-cell">

                                        {user.avatar ? (

                                            <img
                                                src={user.avatar}
                                                alt={user.name}
                                                className="avatar"
                                            />

                                        ) : (

                                            <div className="avatar-placeholder">
                                                {user.name.charAt(0)}
                                            </div>

                                        )}

                                        <span>{user.name}</span>

                                    </div>

                                </td>

                                <td data-label="Email">
                                    {user.email}
                                </td>

                                <td data-label="Role">

                                    <span
                                        className={`role ${user.role}`}
                                    >
                                        {user.role}
                                    </span>

                                </td>

                                <td data-label="Joined">

                                    {new Date(
                                        user.createdAt
                                    ).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default UsersTable;