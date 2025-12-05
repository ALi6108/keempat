"use client";
import Image from "next/image";
import {useState, ReactNode} from "react";
type sidebarProps = {
    children: ReactNode;
    title: String;
};
export default function Sidebar({ children, title }: sidebarProps){
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
     <nav>
      <div className="bg-gray-500 hover:bg-black transition-all duration-500 text-white px-5 container mx-auto flex w-full items-center justify-between  ">
        
        <a href="" className="w-25 mr-20"><img src="/bahanproject/log.png" /></a>
        <div className="hidden md:inline space-x-6 text-20 font-semibold">
          <a className="hover:text-yellow-500" href="/">Home</a>
          <a className="hover:text-yellow-500" href="/berita">News</a>
          <a className="hover:text-yellow-500" href="/profil">Profil</a>
        </div>
        <button className="hidden md:inline bg-yellow-500 text-white px-3 py-1 rounded-1xl">Masuk</button>
        {
        isOpen ? (
        <button onClick={() => setIsOpen(false)} className="md:hidden  absolute mx-auto items-center  right-6 top-5 ">
        
                <Image
                  onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-full   h-10 mt-3 transition-transform duration-500 rotate-0"
                    src="/bahanproject/close.png"
                    alt="Menu Icon"
                    width={80}
                    height={80}
                  />
              </button>
            ):(
              <button onClick={() => setIsOpen(true)} className="md:hidden absolute right-6 top-5 ">
                <Image
                  onClick={() => setIsOpen(isOpen)}
                    className="md:hidden w-full  h-10 mt-3 transition-transform duration-500 rotate-180"
                    src="/bahanproject/hmbgr.png"
                    alt="Menu Icon"
                    width={80}
                    height={80}
                  />
              </button>
            )}
      </div>
      {isOpen && (
       <div className="md:hidden">
        <div className="absolute container flex flex-col bg-black text-white font-semibold shadow-md inset-x-0 mx-auto px-6 py-5  ">
          <a className="hover:text-yellow-500" href="/">Home</a>
          <a className="hover:text-yellow-500" href="/berita">News</a>
          <a className="hover:text-yellow-500" href="">Profil</a>
        </div>
      </div>
     
      )}
      
       </nav>
       <div>{children}</div>
       </div>
  )
}