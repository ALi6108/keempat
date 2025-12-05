import Sidebar from "@/components/sidebar";


export default function Dashboard(){
  return(
    <Sidebar title="Dashboard">
    <section className="bg-black px-5 container mx-auto md:flex md:justify-between items-center  space-x-6">
      <div className="md:w-3/6 text-center text-white md:text-left">
        <h4 className="text-xl font-bold">Welcome to my Website !</h4>
        <h3 className="text-5xl font-bold mb-center">HELLO EVERYONE !</h3>
        <p className="text-gray-100 mb-5">
          Namaku Ali Zainal Abidin, dan saya bersekolah di SMK Telkom Malang.
          dan Ini adalah Web pertama saya, yang saya buat
          Hope enjoy in my web guys!!
          </p>
        <button className="bg-yellow-500 hover:bg-yellow-800 transition-all duration-500 text-white font-bold px-4 py-2 rounded-2xl">Create Account</button>
      </div>
      <img className="md:w-3/6" src="/bahanproject/log.png" />
    </section>
   
        
    </Sidebar>

  )
}