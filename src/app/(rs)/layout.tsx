import Header from "@/components/ui/Header"
import NavButton from "@/components/ui/NavButton";

export default function RSLayout({children}: {children: React.ReactNode}){
    return(
        <div className="mx-5 my-5 sm:mx-20">
            <Header />
            <div className="mx-10">
                {children}
            </div>
        </div>
    );
}
  