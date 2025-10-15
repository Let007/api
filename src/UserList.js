import {useState, useEffect} from "react";
import axios from "axios";

function UserList() {
    const [users, setusers] = usestate([]);
        const [loading, setLoading] = usestate(true);

        useEffect(() => {
            axios.get('https://jsonplaceholder.typicode.com/users')
            .then(response => {
                setusers(response.data);
                setLoading(false);
        
            })
            .catch(error => {
                console.error(error);
                setLoading(false);
            });

        }, [])
    
        if(loading){
            return <div> Carregando... </div>
        }
            
    return(

        <div>
            <h1>Lista de usuários</h1>
            <ul>
                {users.map(users => (
                    <li key={users.id}> {users.name} </li>
                ))}
            </ul>
        </div>
    )

}