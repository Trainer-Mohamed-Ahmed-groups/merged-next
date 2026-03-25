import { getUsers } from "@/app/_utils/getter"

export default async function page() {

    const users = await getUsers()

    console.log(users)
    return (
        <div>
            <h2 className="text-center text-3xl">Users</h2>
            {users.map(user =>
                <div key={user.id}>{user.name}</div>
            )}
        </div>
    )
}
