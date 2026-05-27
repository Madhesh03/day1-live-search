import { useEffect, useState } from "react";

export default function SearchUsers() {
    const USERS = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com' }
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [filteredUsers, setFilteredUsers] = useState(USERS);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setTimeout(() => {
            setFilteredUsers(
                USERS.filter((user) => 
                    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                    user.email.toLowerCase().includes(searchTerm.toLowerCase())
            ))
            setLoading(false);

        }, 500);
        setLoading(true);

    },[searchTerm])
    return (
        <div>
            <div>
                <input type="text" placeholder="Search user" onChange={(e) => setSearchTerm(e.target.value)}  value={searchTerm}/>
            </div>
            { loading ? (
                <p>Searching...</p> ) :
                filteredUsers.length > 0 ? (
                    <div>
                        {filteredUsers.map((user) => (
                            <div key={user.id}>
                                <p>name : {user.name} </p>
                                <p>name : {user.email} </p>
                            </div>
                        ))}
                        <p>
                            Total Users found : {filteredUsers.length}
                        </p>
                    </div> ) : (
                    <div>
                        No Users Found
                    </div>
                    )
            }
        </div>
    )
}