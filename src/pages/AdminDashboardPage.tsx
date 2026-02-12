import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"

type UserType = {
  id: string
  email: string
  name?: string
  role?: string
  status?: string
}

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<UserType[]>([])
  const [loading, setLoading] = useState(false)

  const fetchUsers = async () => {
    try {
      setLoading(true)

      // ambil session login
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session?.access_token) {
        console.error("NO TOKEN")
        return
      }

      console.log("Access token OK")

      const res = await fetch(
        "https://vpewcjrdiiddawjlmwas.supabase.co/functions/v1/server/admin/users",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            "Content-Type": "application/json",
          },
        }
      )

      if (!res.ok) {
        const txt = await res.text()
        console.error("Server response:", txt)
        throw new Error("Failed request")
      }

      const data = await res.json()

      console.log("Users:", data)

      setUsers(data.users || [])
    } catch (err) {
      console.error("Error fetchUsers:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <button
        onClick={fetchUsers}
        className="px-4 py-2 bg-green-600 text-white rounded-lg mb-6"
      >
        Refresh
      </button>

      {loading && <p>Loading users...</p>}

      {!loading && users.length === 0 && (
        <p>No users found (or request failed)</p>
      )}

      <div className="space-y-3">
        {users.map((u) => (
          <div
            key={u.id}
            className="p-4 border rounded-xl flex justify-between"
          >
            <div>
              <p className="font-semibold">{u.name || "-"}</p>
              <p className="text-sm text-gray-500">{u.email}</p>
            </div>

            <div className="text-sm">
              {u.role} | {u.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
