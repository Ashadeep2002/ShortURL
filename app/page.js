import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
          <div className="flex flex-col gap-4 items-center justify-center">
            <p className="text-2xl font-bold">
              The Best URL shortner in the market
            </p>
            <p className="px-56 text-center">
              We are the most straightforward URL Shortner in the world. Most of the URL shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener.
            </p>
            <div className='flex gap-3 justify-start'>
              <Link href="/shorten"><button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>Try Now</button></Link>
              <Link href="/github"><button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>GitHub</button></Link>
            </div> 
          </div>
          <div className="flex justify-start relative">
              <Image className="mix-blend-darken" alt="an img of a vector" src={"/vector_2.jpg"} fill={true} />
          </div>
      </section>
    </main>
  );
}
