// components/ErrorBlock.jsx
import "./ErrorBlock.css";
function ErrorBlock({ errors ,messageToShow }) {
  if ((!errors || errors.length === 0) && (!messageToShow)) return null;
  console.log("Inside the error block ",messageToShow);
  if(messageToShow){
    return (
      <>
      <div className="error-block">
        <h3>{messageToShow}</h3>
      </div>
      </>
    );
  }
  return (
    <div className="error-block">
      <h3>Please fix the following errors:</h3>
      
      <ul>
        {errors.map((error, index) => (
          <li key={index}>{error.message}</li>
        ))}
      </ul>
    </div>
  );
}

export default ErrorBlock;