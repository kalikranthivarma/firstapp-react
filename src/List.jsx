import React,{ useState} from 'react'

export default function List() {
    const [employee,setEmployee]=useState([{id:1,employee:"Kranthi",salary:50000},
                                           {id:2,employee:"Ravi",salary:75000},
                                           {id:3,employee:"Vamsi",salary:60000}]

    )  
    console.log(employee)
    
  return (
    <div>
         <h1>Employee List</h1>
        {
            employee.map((i)=>(
               <div key={i.id}>
                <p>Employee:{i.employee}</p>
                <p>ID:{i.id}</p>
                <p>Salary:{i.salary}</p>
               </div>
            ) )
        }
      
    </div>
  )
}