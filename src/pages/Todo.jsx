import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import graduated from "../assets/graduated.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { deleteData, editData, getData, postData } from "../api/Config";
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

const Todo = () => {

    const [show, setShow] = useState(false)
    const [show1, setShow1] = useState(false)
    const [showToast, setShowToast] = useState(false)
    const [position, setPosition] = useState("top-end");
    const [Display, setDisplay] = useState([])
    const [addData, setaddData] = useState({
        name:" ",
        course : " ",
        grade : " "
    })
    const [editSetData, seteditSetData] = useState({})

    const getAllData = async ()=>{
      let alldata =  await getData()
      setDisplay(alldata.data)
    }

    const setdata = async ()=>{
       let postDetails = await postData(addData)
       setaddData(postDetails)
       getAllData()
       setShowToast(true); 
       
    }

    const deleteDetails = async (id)=>{
       let deleted =  await deleteData(id)
       console.log(deleted)
       getAllData()
     
    }

   const editDetails = (value)=>{
      seteditSetData(value)
   }

    const editAllData = async ()=>{
      let editedBody = {
        name : editSetData.name,
        course : editSetData.course,
        grade : editSetData.grade
      }
      let editedData = await editData(editSetData.id,editedBody)
      console.log(editedData.data)
      getAllData()
    }
    

    useEffect(() => {
      getAllData()
    }, [])
    

  return (
    <div>
      <div>
        <Navbar className="bg-danger border rounded-bottom-4">
          <Container>
            <Navbar.Brand className="text-light fw-bold" href="#home">
              <img
                alt="Logo"
                src={graduated}
                width="30"
                height="30"
                className="d-inline-block align-top"
              />{" "}
              Student Management App
            </Navbar.Brand>
          </Container>
        </Navbar>
      </div>
      <div className="container d-flex justify-content-center mt-5">
        <div className="text-center">
          <h4 className="fw-bold">Manage Student Using CRUD Operations</h4>
          <button onClick={()=>
            {
              setShow(true)
            }} className="btn btn-success mt-3 fw-bold ">
            Create Student <FontAwesomeIcon icon={faPlus} />{" "}
          </button>
        </div>
      </div>
      <div show = {show} onHide={() => setShow(false)}
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >

      {/* add stdt  modall */}


      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Student Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <div>
            <input onChange={(e)=>setaddData({...addData,name:e.target.value})} className="form-control" placeholder="Student Name" type="text" /><br />
            <input onChange={(e)=>setaddData({...addData,course:e.target.value})} className="form-control" placeholder="Course" type="text" /><br />
            <input onChange={(e)=>setaddData({...addData,grade:e.target.value})} className="form-control" placeholder="Grade" type="text" /><br />
            </div>

        </Modal.Body>
        <Modal.Footer>
          <Button className="btn btn-success" onClick={() =>{
                setShow(false)
                setdata()           
          } 

          }>
            Submit
          </Button>
        </Modal.Footer>
      </Modal>


          {/* edit modall */}

          <Modal show={show1} onHide={() => setShow1(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Student Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <div>
            <input value={editSetData.name} onChange={(e)=>seteditSetData({...editSetData,name:e.target.value})}  className="form-control" placeholder="Student Name" type="text" /><br />
            <input value={editSetData.course} onChange={(e)=>seteditSetData({...editSetData,course:e.target.value})}  className="form-control" placeholder="Course" type="text" /><br />
            <input value={editSetData.grade} onChange={(e)=>seteditSetData({...editSetData,grade:e.target.value})}  className="form-control" placeholder="Grade" type="text" /><br />
            </div>

        </Modal.Body>
        <Modal.Footer>
          <Button className="btn btn-success" onClick={() =>{
                setShow1(false)
                editAllData()
                
                
          } 

          }>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer position={position} className="p-3">
        <Toast
          onClose={() => setShowToast(false)}
          show={showToast}
          delay={3000}
          autohide
          bg="success"
        >
          <Toast.Header>
            <strong className="me-auto">Student Added</strong>
            <small>Just now</small>
          </Toast.Header>
          <Toast.Body className="text-white">
            Student details Added succesfully
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </div>

<table className="table table-striped border border-3 border-success table-primary mt-5 container">
  <thead className="table-dark">
    <tr>
      <th scope="col">ID</th>
      <th scope="col">Name</th>
      <th scope="col">Course</th>
      <th scope="col">Grade</th>
      <th scope="col">  Operations</th>
    </tr>
  </thead>
 {
    Display.map((value)=>(

  <tbody className="fw-bold">
    <tr>
      <td scope="row">{value.id}</td>
      <td>{value.name}</td>
      <td>{value.course}</td>
      <td>{value.grade}</td>
      <td>
      <div className="d-flex gap-4">
        <button onClick={()=>{
            setShow1(true)
            editDetails(value)
            
            }} className="btn btn-warning">Edit</button>
        <button onClick={()=>deleteDetails(value.id)} className="btn btn-danger">Delete</button>
      </div>
      </td>
    </tr>
  </tbody>

    ))
 }
</table>
    </div>
  );
};

export default Todo;
