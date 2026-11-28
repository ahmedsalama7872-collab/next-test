"use client"
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import Link from "next/link";
import Image from "next/image";
import favIcon from 'src/assets/images (1).jpg'
export default function NavbarCom() {
  return (
    <Navbar fluid rounded>
        
      <NavbarBrand as={Link} href="https://flowbite-react.com">
        <Image src={favIcon} width={80} className="object-cover mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Flowbite React</span>
      </NavbarBrand>
      {/* <NavbarToggle /> */}
      <NavbarCollapse>
        <Link href="/home" >
          Home
        </Link>
        <Link  href="/about">
          About
        </Link>
        <Link href="">Services</Link>
        <Link href="#">Pricing</Link>
        <Link href="#">Contact</Link>
      </NavbarCollapse>
    </Navbar>
  );
}
