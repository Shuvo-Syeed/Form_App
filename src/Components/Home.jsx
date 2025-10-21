import React,{ useState } from "react";
import { useNavigate } from 'react-router';

export default function ContactForm(){
  const [formData, setFormData] = useState({ name: "", email: ""});
  const [submittedData, setSubmittedData] = useState([]);
  const navigate=useNavigate();

  const handleName = (e) => setFormData({ ...formData, name: e.target.value });
  const handleEmail = (e) => setFormData({ ...formData, email: e.target.value });
 


  const handleSubmit = (e) => {
    e.preventDefault();
  const lebu={
    name:formData.name,
    email:formData.email,
    id:submittedData.length+1
  }
  console.log("s",lebu);
    setSubmittedData([...submittedData,lebu]);
    console.log("fData",formData);
    setFormData({ name: "", email: ""});
    
  }
 
  const handleShow = (data) => {
    navigate(`/List/${data.id}`, { state: { data } });
    console.log(data);
  };
 
  
  return (
    <div>
    
      <form onSubmit={handleSubmit}>
       <h3>Name:<input type="text" name="name"value={formData.name} onChange={handleName}></input></h3>
        <h3>Email:<input type="email" name="email"value={formData.email} onChange={handleEmail}></input></h3>
      
        <button type="submit">Submit</button>
      </form>
      <table>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
          {submittedData?.map((data)=>(
            <tr>
              <td>{data?.id}</td>
              <td>{data?.name}</td>
              <td>{data?.email}</td>
              <td>
                <button onClick={()=>handleShow(data)}>Show</button>
              </td>
            </tr>
          ))}
        </table>

    
  
    </div>
  );
}