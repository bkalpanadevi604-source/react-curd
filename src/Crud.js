import './Crud.css';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import { useState } from 'react';
import Table from 'react-bootstrap/Table';


function Crud() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const[users,setUsers]=useState([]);
  const handleDelete=(index)=>{
    setUsers(users.filter((_, i) => i !== index));
  };
  const handleEdit=(index)=>{
    const userToEdit = users[index];
    setUsername(userToEdit.username);
    setEmail(userToEdit.email);
    setUsers(users.filter((_, i) => i !== index));
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Username:', username);
    console.log('Email:', email);
    const newUser = { username, email };
    setUsers([...users, newUser]);
    setUsername('');
    setEmail('');
  };
  return (

    <div className="Crud">
      <Container style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    
          <Card  style={{ width: '28rem' }}>
  
      <Card.Header>Crud</Card.Header>
      <Card.Body>
        

         <Form.Label htmlFor="username">Username</Form.Label>
      <Form.Control
        type="text"
        id="username"
        aria-describedby="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
         <Form.Label htmlFor="email">Email</Form.Label>
      <Form.Control
        type="email"
        id="email"
        aria-describedby="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button variant="primary" onClick={handleSubmit}>
        submit
      </Button>
      </Card.Body>
    </Card>
    </Container>
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>Username</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, index) => (
          <tr key={index}>
            <td>{user.username}</td>
            <td>{user.email}</td>

            <td>
              <Button variant="warning" onClick={() => handleEdit(index)}>
                Edit
              </Button>{' '}
              <Button variant="danger" onClick={() => handleDelete(index)}>
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
    </div>
  );
}

export default Crud;
