import {useMemo} from 'react'
const HeavyCal = () => {
    let num = 12
    const expensiveCalculation = (num) => {
        console.log('calculating')
        for (let i = 0; i < 1000000000; i++) {}
        return num * 2
    }

    const result = useMemo(() => {
        expensiveCalculation(num)
    },[num])

    return (
        <>
        "Hello this is heavy calculation"
            {result}
        </>
    )
}

export default HeavyCal