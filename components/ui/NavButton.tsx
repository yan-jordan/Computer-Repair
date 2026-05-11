import { LucideIcon  } from "lucide-react";
import { Button } from "@/components/ui/button"; 
import Link from 'next/link'

type Props = {
    icon: LucideIcon, 
    title: string,
    href?: string
}
 
const NavButton = ({icon: Icon,title,href} : Props) => {
    return(
        <div>
              <Button variant="ghost"
                        
                        title="home button"
              >
                    {
                        href
                        ? <Link href={href}> <Icon className="size-6 font-bold" /> </Link>
                        : <Icon/> 
                    }
              </Button>
        </div>
    ) 
}

export default NavButton;