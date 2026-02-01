import { useState, useCallback } from 'react'
import Child from './Child'
import HeavyCal from './HeavyCal'
const Parent = () => {
    const [count, setCount] = useState(0)
    const handleClick = useCallback(()=>{
        console.log('click')
    },[])
    return (
        <>
            "hello parent"
            <br/>
            <button onClick={()=>setCount(count+1)}>
                Count {count}
            </button>
            <Child handledClick={handleClick}/>
            <HeavyCal />
        </>
    )
}

export default Parent