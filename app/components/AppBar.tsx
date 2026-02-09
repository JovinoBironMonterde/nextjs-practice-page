'use client';

import Link from 'next/link';
import logo from '../../public/img/SHP_RGB.png'
import Image from 'next/image';

export default function AppBar() {
  return (
    <header className="w-full h-auto bg-white">
        <div className="container mx-auto w-full h-auto flex items-center justify-between bg-white text-blac p-3">
            <div className="w-full font-semibold text-lg">
                <Image src={logo} width={200} height={200} alt="Logo" />
            </div>
            <div className="w-auto flex items-center gap-10">
                <Link href="#">Login</Link>
                <button className="py-2 px-5 text-white bg-[linear-gradient(90deg,#7B0848_10%,#A41256_100%)] hover:opacity-90 transition rounded-4xl">
                    Contact
                </button>
            </div>
        </div>
        <div className="w-full  bg-[#1F3262] ovverflow-hidden text-white p-4">
            <nav className="container border-0 mx-auto flex gap-4">
                <Link href="#">Knowledge Hub</Link>
                <Link href="#">Programs</Link>
                <Link href="#">Training and Events</Link>
                <Link href="#">News</Link>
                <Link href="#">About us</Link>
            </nav>
        </div>
    </header>
  );
}
