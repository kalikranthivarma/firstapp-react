import natural from '/nature.jpg'
import mountains from './assets/mount.jpg'
import Child from './Child.jsx'
import StoringData, {SecondComponent} from './StoringData.jsx'
import InputStoring from '../InputStoring.jsx'
import Student from './Student.jsx'
import Todo from './Todo.jsx'
function App(){
return(
  <div className="parent">
      <Todo/>
    {/* <Student/> */}
  {/* <InputStoring/> */} 
 { /*  <List/> */}
{/* <StoringData/>
 <SecondComponent/> */}
   { /*<p>Hello World</p>
    <h1>Good morning</h1>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToHUGgB5Qnd-jqL4gpjk6EdYCHS_W-kP1xQg&s" alt="" />
   <img width="30%" src={natural} alt="" />
   <img width="30%" src="./new.webp" alt="" />
   <img width="20%" src={mountains} alt="" />
   <Child name="Kranthi" age="27"/>
   <Child name="Mahesh" age="25"/>
   <Child name="Pawan" age="23"/>
   <Child name="Ravi" age="29"/>*/}
  </div>
)
} 
export default App