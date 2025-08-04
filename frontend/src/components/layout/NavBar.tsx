import Link from "next/link";
import { Button } from "../ui/button";

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between pb-4 border-b px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-32 py-4">
      <div>
        <Link href="/">LevWork</Link>
      </div>
      <ul className="flex items-center space-x-8 text-sm font-medium">
        <li>
          <Link href="/" >Find Talent</Link>
        </li>
        <li>
          <Link href="/">Find Work</Link>
        </li>
        <li>
          <Link href="/">Why LevWork?</Link>
        </li>

        <li>
          <Link href="/" >
            <Button size={"lg"}>Connect Wallet</Button>
          </Link>
        </li>
        <li>
          <Link href="/">
            <Button variant={"secondary"} size={"lg"}>Post a Job</Button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
