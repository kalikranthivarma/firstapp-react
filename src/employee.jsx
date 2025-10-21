import React, { useState } from 'react'

export default function employee() {
    const [employee, setEmployee] = useState([{ id: 1, name: "Kranthi", salary: 50000 },
    { id: 2, name: "Vijay", salary: 75000 },
    { id: 3, name: "Ashok", salary: 65000 }

    ])
    return (
        <div>
            {
                employee.map((i) => (
                    <div key={i.id}>
                        <p>Employee:{i.employee}</p>
                        <p>id:{i.id}</p>
                        <p>Name:{i.name}</p>
                    </div>
                ))
            }
        </div>
    )
}
