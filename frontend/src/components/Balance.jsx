export const Balance = ({value}) => {
    return(
        <div className="flex pt-4 pl-3">
            <div className="font-bold text-lg">Your Balance is : </div>
            <div className="font-semibold text-lg"> Rs {value}</div>
        </div>
    )

}