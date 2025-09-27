export const AppBar=()=>{
    return(
    <div className="shadow h-14 flex justify-between px-4 items-center bg-indigo-100">
            <div className=" mr-4 font-semibold text-3xl">
                Payments App
            </div>
            <div className="flex items-center space-x-4">
                <div className="flex flex-col justify-center h-full mr-4">
                    Hello
                </div>
                <div className="rounded-full h-10 w-10 bg-slate-200 flex justify-center mt-1 mr-2">
                    <div className="flex flex-col justify-center h-full text-xl">U</div>
                </div>
            </div>
    </div>
    );
}
