import Link from "next/link"
import { SparklesIcon } from "lucide-react"

export default function Navigation() {
    return (
        <header className="container mx-auto px-4 flex justify-between items-center">
            <Link href='/' className="flex items-center gap-2">
                <SparklesIcon className='h-6 w-6 text-magic-purple' />
                <span className="text-xl font-bold text-magic-purple">Spirit Shop</span>
            </Link>

            <Link href='/mystery-potion' className="px-4 py-2 rounded 
            bg-secondary text-foreground hover:bg-secondary/80 transition-colors">
                Mystery Potion🔥
            </Link>
        </header>
    )
}