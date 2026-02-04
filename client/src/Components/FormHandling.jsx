import React, {useState} from 'react'

const FormHandling = () => {
    const [bookform,setbookForm]=useState({
        BookName:"",
        BookAuthor:"",
        Price:"",
    });

    function handleChange(e){
        // console.log(e.target.value);
      const {name,value} =  e.target;

      setbookForm((prev)=>(
        {
           ...prev,
           [name]:value
        }
      ))

      console.log(bookform.BookName);
      console.log(bookform.BookAuthor);
      console.log(bookform.Price);

    }
    return (
        <div>
            <form action="">
                <input type="text" name="BookName" value={bookform.BookName} id="" placeholder="Enter book details" onChange={handleChange}/>
                <input type="text" name="BookAuthor" value={bookform.BookAuthor}placeholder="Enter Author Name" onChange={handleChange}/>
                <input type="tel" name="Price" value={bookform.Price} id="" placeholder="Enter Price..." onChange={handleChange}/>
                <button>submit</button>
            </form>
        </div>
    )
}

export default FormHandling;