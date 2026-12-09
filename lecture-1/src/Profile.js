import React from "react";

const person = {
    name: 'Gregorio Y. Zara',
    theme: {
        backgroundColor: 'black',
        color: 'pink'
    }
};

// creating modules or cards and other things together
function Avatar({ person, size }) {
    return (
        <div>
            <img
                className="avatar"
                src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
                alt={person.name}
                width={size}
                height={size}
            />
        </div>
    )
}

function Card({children}){
    return(
        <div className="card">
            {children}
        </div>
    )
}

export function Profile(){
    return(
        <Card>
            <Avatar
            size={100}
            person={{
                name: 'kATSUKO',
            }}
            />

        </Card>
    )
}

export default function TodoList() {
    return (
        <div style={person.theme}>
            <h1>{person.name}'s Todos</h1>
            <img
                className="avat"
                src="https://react.dev/images/docs/scientists/7vQD0fPs.jpg"
                alt="Gregoria Y. Zara"
            />
            <ul>
                <li>Improve videophone</li>
                <li>Prepare aeronautics lect</li>
                <li>Work on the alcohol-fuelled engine</li>
            </ul>
        </div>
    )
}