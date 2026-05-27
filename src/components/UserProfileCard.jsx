import { useState } from "react";

function UserProfileCard({
    id,
    name,
    jobTitle,
    company,
    email,
    phone,
    onDelete
}) {

    // =========================
    // TOGGLE STATE
    // =========================

    const [showDetails, setShowDetails] =
        useState(false);

    // =========================
    // TOGGLE FUNCTION
    // =========================

    function handleToggle() {
        setShowDetails(!showDetails);
    }

    return (

        <div className="card">

            <h2>{name}</h2>

            <p>
                <strong>Job:</strong> {jobTitle}
            </p>

            <p>
                <strong>Company:</strong> {company}
            </p>

            {/* CONDITIONAL RENDERING */}

            {showDetails && (
                <div>

                    <p>
                        <strong>Email:</strong> {email}
                    </p>

                    <p>
                        <strong>Phone:</strong> {phone}
                    </p>

                </div>
            )}

            {/* TOGGLE BUTTON */}

            <button onClick={handleToggle}>

                {showDetails
                    ? "Show Less"
                    : "Show More"}

            </button>

            {/* DELETE BUTTON */}

            <button
                onClick={() => onDelete(id)}
            >
                Delete
            </button>

        </div>
    );
}

export default UserProfileCard;