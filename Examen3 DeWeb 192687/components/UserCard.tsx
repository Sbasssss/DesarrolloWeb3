interface User {
  id: number
  name: string
  email: string
  avatar: string
  role: string
}

export function UserCard({ user }: { user: User }) {
  const imageUrl = user.avatar?.replace(/['"]/g, "") || "/placeholder.svg?height=256&width=256"

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={user.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "/diverse-avatars.png"
          }}
        />
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{user.name}</h3>

        <p className="text-gray-600 text-sm mb-2">{user.email}</p>

        <div className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded">
          {user.role || "User"}
        </div>
      </div>
    </div>
  )
}
