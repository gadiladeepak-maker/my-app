import React ,{useState}from 'react'


export default function TextForm(props) {
  const [text, setText] = useState("");
  const handleOnUppercase= ()=>{
    console.log("Uppercase was clicked" );
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase!","success");

  }
  const handleOnLowercase= ()=>{
    console.log("Lowercase was clicked" );
    setText(text.toLowerCase());
    props.showAlert("Converted to Lowercase!","success");
  }
  const handleOnChange = (event)=>{
    console.log("On change");
    setText(event.target.value);
    props.showAlert("Text changed!","success");
  }   
const handleclearText = ()=>{
setText("");
props.showAlert("Text cleared!","success");
}

const handleCopy = () => {
  console.log("I am copy");
  var text = document.getElementById("mybox");
  text.select();
  navigator.clipboard.writeText(text.value);
  props.showAlert("Copied to clipboard!","success");
}
const handleExtraSpaces = () => {
  let newText = text.split(/[ ]+/);
  setText(newText.join(" "));
  props.showAlert("Extra spaces removed!","success");
}   
return (
    <div className="container" style={{color:props.mode === 'dark' ? 'white' : 'black'}}>
   <h1 > {props.title}</h1>
 <div class="mb-3">
  
  <textarea class="form-control"  value ={text}  style={{backgroundColor:props.mode === 'dark' ? 'grey' : 'white'
    ,color:props.mode === 'dark' ? 'white' : 'black'
  }} onChange={handleOnChange} id="mybox" rows="8">  </textarea>

 </div>     
 <button className="btn btn-primary  mx-1" onClick={handleOnUppercase}> Convert to Uppercase</button>
 <button className="btn btn-primary mx-1"   onClick={handleOnLowercase}> Convert to lowerCase</button>
 <button className="btn btn-primary mx-1" onClick={handleclearText}> clear text</button>
 <button className="btn btn-primary mx-1" onClick={handleCopy}> Copy Text</button>
 <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}> Remove Extra Spaces</button>
    </div>
  );
}
