import React, { useState } from 'react'

export default function student() {
    const [name, setName] = useState([{ id: 1, name: "Srinu", section: "9th"},
    { id: 2, name: "Vamsi", section: "8th"},
    { id: 3, name: "Nikhil", section: "10th"}
    ])
    return (
        <div>
            {
                name.map ((i) => (
                    <div key={i.id}>
                        <p>ID:{i.id}</p>
                        <p>Name:{i.name}</p>
                        <p>Section:{i.section}</p>
                    </div>
                ))
            }
        </div>
    )
}