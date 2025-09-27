import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './Assignment.css'

const Assignment = () => {
    const [data, setData] = useState([])
    
    const userData = async () => {
        const users = await axios.get('https://jsonplaceholder.typicode.com/users')
        setData(users.data)
        console.log(users.data)
    }
    useEffect(() => {
     userData()
    }, [])
    
    
  return (
    <div>
       <table>
        <tbody>
        <tr>
            <th className='headBackground'>id</th>
            <th className='headBackground'>Name</th>
            <th className='headBackground'>Username</th>
            <th className='headBackground'>Email</th>
            <th className='headBackground'>Address</th>
            <th className='headBackground'>Geo(Lat-lon)</th>
            <th className='headBackground'>Phone</th>
            <th className='headBackground'>Website</th>
            <th className='headBackground'>Company</th>
        </tr>      
        {
            data.map(user => (
                <tr key = {user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td><a href = {`${user.email}`}>{user.email}</a></td>
                <td className='style'>street: {user.address.street} <br />suite: {user.address.suite} <br />city: {user.address.city} <br />zipcode: {user.address.zipcode}</td>
                <td>{user.address.geo.lat} {user.address.geo.lng}</td>
                <td>{user.phone}</td>
                <td><a href = {`${user.website}`}>{user.website}</a></td>
                <td className='style'>{user.company.name} <br /> {user.company.catchPhrase} <br />{user.company.bs}</td>
                </tr>
            ))
        }
        </tbody>
       </table>
    </div>
  )
}

export default Assignment