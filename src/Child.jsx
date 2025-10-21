import './Child.css'
function Child(props){
    console.log(props)
    return(
        <div className='parent'>
            Good Afternoon{props.name} {props.age}
        </div>
    )
}
export default Child