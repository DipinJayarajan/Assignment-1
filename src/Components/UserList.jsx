import React from "react";
import UserCard from "./UserCard";

export default function UserList({ users }) {
  return (
    <div className="container mt-4">
      <div className="row">
        {users.map((user) => (
          <div key={user.id} className="col-md-4 mt-4 mb-4 card-deck">
            <UserCard user={user} />
          </div>
        ))}
      </div>
    </div>
  );
}