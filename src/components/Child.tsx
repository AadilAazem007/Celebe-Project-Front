import { memo } from "react"
const Child = memo(({handledClick}) => {
    console.log("child rendered")
    return (
        <>
            <button onClick={handledClick}>Click</button>
        </>
    )
})
export default Child