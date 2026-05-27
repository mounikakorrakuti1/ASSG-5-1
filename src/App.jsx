import { useState } from "react";

import "./App.css";

import UserProfileCard
from "./components/UserProfileCard";

function App() {

    // =========================
    // USERS STATE
    // =========================

    const [users, setUsers] = useState([
        {
            id: 1,
            name: "Mounika",
            jobTitle: "Frontend Developer",
            company: "SRKR Tech",
            email: "mounika@gmail.com",
            phone: "9876543210"
        },
        {
            id: 2,
            name: "Rahul",
            jobTitle: "Backend Engineer",
            company: "Infosys",
            email: "rahul@gmail.com",
            phone: "9123456780"
        },
        {
            id: 3,
            name: "Sneha",
            jobTitle: "UI Designer",
            company: "Wipro",
            email: "sneha@gmail.com",
            phone: "9012345678"
        }
    ]);

    // =========================
    // DELETE USER FUNCTION
    // =========================

    function handleDelete(id) {

        const updatedUsers =
            users.filter(
                user => user.id !== id
            );

        setUsers(updatedUsers);
    }

    return (

        <div className="container">

            <h1>
                User Profile Cards
            </h1>

            <div className="grid">

                {users.map(user => (

                    <UserProfileCard
                        key={user.id}
                        {...user}
                        onDelete={handleDelete}
                    />

                ))}

            </div>

        </div>
    );
}

export default App;