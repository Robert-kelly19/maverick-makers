import Link from "next/link";
import NavBar from "./components/navBar";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Twitter} from "lucide-react";
import Form from "./components/form";


export default function Home() {
  return (
    <>
    <NavBar/>

    <section className="flex justify-center text-center mt-40">
      <div className="">
        <h3 className="text-2xl">Bikenn Njukang</h3>
        <h1 className="font-bold text-5xl md:text-7xl mb-3"> Work Smart.<br/> <span className="line-through decoration-red-400">Not Hard</span></h1>
        <p className="text-5px md:text-2xl md:w-165 mb-3">Join 120,000+ getting mindf*cked twice a week reading about the mind, the internet, and the future.</p>
        <Link href='' className="text-2xl font-normal">&#x1F517; Receive 2 free letters a week</Link>
      </div>
    </section>

       <section id="about" className="mb-40">
      <div className="flex justify-center text-center mt-40">
        <div className="">
        <h3 className="text-2xl">About Me</h3>
        <h1 className="font-bold text-4xl md:text-7xl mb-2"> Bikenn Njukang</h1>
        <p className="text-5px md:text-2xl md:w-165 mb-3">Just a human obsessed with humans.</p>
        </div>
      </div>
      <div className="flex md:space-x-55 md:flex-row flex-col">
        <div className="">
          <Image src='/mike1.jpg' width={3000} height={2000} alt="my pic" className="image"/>
          <div className="flex mt-8 space-x-1 ml-[30%] opacity-70 mb-10">
            <Link href='https://www.linkedin.com/in/bikenn-njukang-766981200/?originalSubdomain=cm'><Linkedin color="gray" size={30}/></Link>
            <Link href='https://web.facebook.com/bikennnjukang/?_rdc=1&_rdr#'><Facebook color="gray"size={30}/></Link>
            <Link href='https://x.com/bikenn_njukang'><Twitter color="gray" size={30}/></Link>
            <Link href='https://www.instagram.com/bikenn_njukang/?hl=en'><Instagram color="gray" size={30}/></Link>
          </div>
        </div>
        <div className="space-y-5 ">
           <h3 className="font-bold text-3xl md:text-2xl mb-2 md:text-left text-center">Hey, I`m Njukang</h3>
           <p className="md:text-xl text-gray-300">a digital entrepreneur and sales strategist who runs a 6-figure online business and who has also coached over 30 young Cameroonians to exit their comfort zones and take responsibilty over their finances helping them to start making money off the internet.
           Upon graduating from the University of Yaounde 2, Soa with a bachelor&apos;s degree in Administration and Management of Enterprises, he decided to start a business which was something he had always wanted to do after his first business had failed during his university days. After being exposed to the digital world and the numerous opportunities which the internet offers, he decided to take a leap of faith and start a business selling solutions to specific problems faced by specific people in the form of digital products online.
           His first 2 months were tough but he kept going and in his 3rd month, he made 238,000Xaf and this was just the begining of several milestones. Since then, he has made it his mission to preach the good news to other Cameroonians about the countless opportunities the internet offers in this digital era.</p>
           <p className="md:text-xl text-gray-300 t"><span className="font-bold text-3xl md:text-2xl mb-2">WHAT I DO</span> <br />
           As a digital entrepreneur and sales strategist, my greatest ambition has always been to assist ambitious youths in breaking all the odds to make enough income for themselves in order to escape the rat race. I do this by helping them acquires high income skills so that they can also start a profitable business without having to work at a shitty job and live paycheck to paycheck.
           </p>
           </div>
      </div>
    </section>
    <footer>
      <Form/>
    </footer>
    </>
  );
}
