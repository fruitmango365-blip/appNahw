import imgone from '/public/Ajārūmīya_book_cover.jpg'
import {useNavigate} from 'react-router-dom'
function Home(){
const navigating = useNavigate()
    return <>
     <div className="container">
      <div className="overlay">
        <h1 className="title">أهلاً وسهلاً</h1>
        <br></br>
        <h2 className="subtitle">
          Welcome to your journey of learning Arabic
        </h2>

        <p className="text">
          Learn Arabic step by step with beauty, simplicity, and clarity.
        </p>
<div className="containertwo">
        <img src={imgone} className="image" alt="arabic aesthetic" />
        <button className="strtLearning" onClick={()=>navigating("/Practicing")}>start learning</button>
        </div>
      </div>
    </div>
    
    
    </>
}
export default Home