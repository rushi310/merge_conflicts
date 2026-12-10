const stdForm=document.getElementById('stdForm')
const fnameControl=document.getElementById('fname')
const lnameControl=document.getElementById('lname')
const emailControl=document.getElementById('email')
const contactControl=document.getElementById('contact')
const bloodGroupControl=document.getElementById('bloodGroup')
const student = document.getElementById('student')
const submitBtn=document.getElementById('submitBtn')
const updateBtn =document.getElementById('updateBtn')

let stdsArr = [
    {

        fname: "Rahul",
        lname: "Patil",
        email: "rahul@gmail.com",
        contact: "9876543210",
        bloodGroup: "A+",
        stdId:125
    },
    {

        fname: "Priya",
        lname: "Sharma",
        email: "priya@gmail.com",
        contact: "9876543211",
        bloodGroup: "B+",
        stdId:126
    },
    {

        fname: "Aman",
        lname: "Khan",
        email: "aman@gmail.com",
        contact: "9876543212",
        bloodGroup: "O+",
        stdId:127
    },
    {

        fname: "Sneha",
        lname: "Joshi",
        email: "sneha@gmail.com",
        contact: "9876543213",
        bloodGroup: "AB+",
        stdId:128
    },
    {

        fname: "Riya",
        lname: "Deshmukh",
        email: "riya@gmail.com",
        contact: "9876543214",
        bloodGroup: "O-",
        stdId:129
    }
];

function createTable(arr){
    let result='';
    arr.forEach((std,i)=>{
        result+=`<tr id="${std.stdId}">
        <td>${i+1}</td>
        <td>${std.fname}</td>
        <td>${std.lname}</td>
        <td>${std.email}</td>
        <td>${std.contact}</td>
        <td>${std.bloodGroup}</td>

        <td>
        <button class ="btn btn-sm btn-outline-info" data-id="${std.stdId}" onclick="onEdit(this)">
        <i class ="fa-solid fa-pen-to-square"></i>
        </button>
        </td>

        <td>
        <button class ="btn btn-sm btn-outline-danger" data-id="${std.stdId}" onclick="onRemove(this)">
        <i class ="fa-solid fa-trash"></i>
        </button>
        </td>
        </tr>

    
        `
    })
    student.innerHTML=result;
}
createTable(stdsArr);

<<<<<<< HEAD
// Remove Functionality

function onRemove(ele){
    let getconfirm = confirm('Are you sure?')
    if(getconfirm){
        let REMOVE_ID = ele.dataset.id;
        let removeIndex = stdsArr.findIndex(t=> t.stdId == REMOVE_ID)
        stdsArr.splice(removeIndex,1)

        let li = document.getElementById(REMOVE_ID)
        li.remove()
        createTable(stdsArr);
    }
}
=======
 //Add functionality 

 function onstdAdd(eve){
    
    eve.preventDefault();

    let stdobj = {
        stdId : Date.now(),
        fname : fnameControl.value,
        lname : lnameControl.value,
        email : emailControl.value,
        contact : contactControl.value,
        bloodGroup : bloodGroupControl.value,
        
    }

    stdsArr.push(stdobj);
    createTable(stdsArr);
    stdForm.reset();
 }
 stdForm.addEventListener('submit',onstdAdd);


 
>>>>>>> 84d4672130f39016c9fc4bac974bcee508a43bda
