"use client";
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import Link from "next/link";
import Image from "next/image";
import favIcon from "src/assets/images (1).jpg";
import { usePathname } from "next/navigation";
export default function NavbarCom() {
  const pathName = usePathname();

    const paths = [
        {title:'home',link:'/'},
        {title:'about',link:'/about'},
        {title:'services',link:'/services'},
        {title:'prices',link:'/prices'},
        {title:'signup',link:'/signup'},
        {title:'login',link:'/login'}
    ] 

  return (
    <Navbar fluid rounded>
      <NavbarBrand as={Link} href="https://flowbite-react.com">
        <Image
          src={favIcon}
          width={80}
          className="object-cover mr-3 h-6 sm:h-9"
          alt="Flowbite React Logo"
        />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          Flowbite React
        </span>
      </NavbarBrand>
      {/* <NavbarToggle /> */}
      <NavbarCollapse>

        {
            paths.map((link)=>{
                return(
                    <Link key={link.title} className={pathName==link.link?`text-green-600`:``} href={link.link}>{link.title}</Link>

                )
            })
        }
      
      </NavbarCollapse>
    </Navbar>
  );
}
