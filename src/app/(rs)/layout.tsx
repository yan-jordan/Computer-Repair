import Header from "@/components/ui/Header"

export default function RSLayout({children}: {children: React.ReactNode}){
    return(
        <div className="mx-20 my-5">
            <Header />
            <div className="mx-10">
                {children}
            </div>
        </div>
    );
}
  