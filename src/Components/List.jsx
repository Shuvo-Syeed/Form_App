import React from 'react'
import { useNavigate,useLocation} from 'react-router'

export default function List() {
  const location = useLocation(); 
  const navigate = useNavigate(); 
  const { data } = location.state;

  

  return (
    <div>
      <h1>Details</h1>
      <p><strong>Id:</strong> {data?.id}</p>
      <p><strong>Name:</strong> {data?.name}</p>
      <p><strong>Email:</strong> {data?.email}</p>

      <button onClick={() => navigate(-1)}>Go Back</button> 
    </div>
  )

}