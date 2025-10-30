import React from "react";

/**
 * Brief user card content — visual-only.
 * The wrapper .card handles hover and click.
 */
export default function UserCard({ user }) {
  const initials = user.name
    .split(" ")
    .map(n => n[0])
    .slice(0,2)
    .join("")
    .toUpperCase();

  return (
    <div>
      <div className="card-header">
        <div className="avatar">{initials}</div>
        <div>
          <div style={{fontWeight:700, fontSize:16, color:'#000'}}>{user.name}</div>
          <div style={{color:'#6b7280', fontSize:13}}>{user.company?.name}</div>
        </div>
      </div>

      <p style={{marginTop:8}}>📧 {user.email}</p>
      <p>📞 {user.phone}</p>
      <p>📍 {user.address?.city}</p>

      <small>Click to view details</small>
    </div>
  );
}
