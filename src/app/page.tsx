import  Link  from "next/link";

export default function Home() {
  
  return (
    <div className='bg-main min-h-screen flex text-white font-bold'>
        <div className=" backdrop-blur-lg flex-row gap-3 w-80 m-auto p-10 text-center rounded-2xl sm:w-100">
            <div className="text-xl font-bold flex flex-col gap-7.5 justify-center items-center">
            <h1 className="text-3xl font-extrabold">Pouyan's Computer</h1>
            <h1>Repair shop</h1>
            <h1>555 GateAWay Lane</h1>
            <h1>Open Daily: 5A.M. 9P.M.</h1>
            <div className="flex justify-center items-center">
            <Link  href="/home" className="text-xl underline">+98 912 369  3260
            </Link>
            </div>
            </div>
            
        </div>
    </div>
  );
}
