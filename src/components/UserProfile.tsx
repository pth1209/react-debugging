interface User {
  id: number
  name: string
  email: string
}

interface UserProfileProps {
  user: User
}

function UserProfile({ user }: UserProfileProps) {
  return (
    <div className="user-profile">
      <div className="profile-card">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p className="user-id">ID: {user.id}</p>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
