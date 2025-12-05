 
import Image from "next/image";
import Link from "next/link";
import { arrayBerita } from '../../data/berita';


export default function Dashboard({ searchParams }: { searchParams: { category?: string } }) {
    
const category = searchParams.category;


const filteredPorto = category
     ? arrayBerita.filter(berita => berita.category.toLowerCase() === category.toLowerCase())
     : arrayBerita;


 return (
     <main className="container mx-auto">
         <div className="mx-auto max-w-2xl px-4 py-5 sm:px-6 sm:py-10 lg:max-w-7xl lg:px-8 h-screen">
           <h2 className="text-2xl font-bold tracking-tight text-center text-soft-brown">BREAKING NEWS</h2>
           <div className="mt-2 mb-6 flex justify-center space-x-4">
     <Link href="/berita" className={`text-soft-brown ${!category ? 'font-bold' : ''}`}>All</Link>
     <Link href="/berita?category=Latest" className={`text-soft-brown ${category === 'Latest' ? 'font-bold' : ''}`}>Latest</Link>
     <Link href="/berita?category=VIRAL!" className={`text-soft-brown ${category === 'VIRAL!' ? 'font-bold' : ''}`}>VIRAL !</Link>
</div>

         <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
         {filteredPorto.map((berita, index) => (
             <div key={index} className="group relative">
                 <Link href={`/berita/${berita.id}`}>
                     <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
                         <Image
                           alt={berita.name}
                           src={berita.image}
                           width={100}
                           height={100}
                           unoptimized
                           className="h-full w-full object-cover object-center lg:h-full lg:w-full"
                         />
                     </div>
                     <div className="mt-4 flex justify-between">
                         <div>
                             <h3 className="text-sm font-bold text-yellow-700">{berita.name}</h3>
                             <p className="mt-1 text-sm text-black">{berita.description}</p>
                         </div>
                     </div>
                 </Link>
             </div>
         ))}
         </div>
         </div>
     </main>
 );
}

