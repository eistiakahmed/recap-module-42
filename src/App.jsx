import { Menu, X } from 'lucide-react';
import './App.css';
import { Suspense, useState } from 'react';
import PricingOption from './Components/PricingOption/PricingOption';
import ResultCart from './Components/ResultChart/ResultCart';
import ThreeDimScatterChart from './Components/ThreeDimScatterChart/ThreeDimScatterChart';
import axios from 'axios';
import MarksCart from './Components/MarksCart/MarksCart';

const navLinks = [
  {
    id: 1,
    name: 'Home',
    path: '/',
  },
  {
    id: 2,
    name: 'About',
    path: '/about',
  },
  {
    id: 3,
    name: 'Services',
    path: '/services',
  },
  {
    id: 4,
    name: 'Blog',
    path: '/blog',
  },
  {
    id: 5,
    name: 'Contact',
    path: '/contact',
  },
];

const gymPricing = async() => {
  const res = await fetch("/gymPricing.json")
  return res.json()

}

const markPromise = axios.get("/marksData.json")



function App() {
  const [open, setOpen] = useState(false);
  const link = navLinks.map((link) => (
    <li key={link.id} className="mr-10 font-medium hover:text-red-500 pl-2 w-full"> 
      <a  href={link.path}>{link.name}</a>
    </li> 
  ));

  const pricePromise = gymPricing()
  return (
    <>
      <nav className="shadow pb-3">
        <div className="mt-3 mx-5 md:mx-10  lg:w-11/12 lg:mx-auto">
          <div className="flex justify-between items-center ">
            <span
              className="flex gap-2 items-center relative"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <X className="lg:hidden" />
              ) : (
                <Menu className="lg:hidden" />
              )}

              <ul className={`lg:hidden absolute duration-500 shadow ${open? "top-13": "-top-50"}  p-3`}>{link}</ul>
              <h2 className="mr-10 font-bold text-xl">Dark</h2>
            </span>
            <ul className="lg:flex hidden items-center">{link}</ul>
            <button className="bg-gray-500 p-3 text-white rounded-2xl cursor-pointer font-medium">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <Suspense fallback={<span className="loading loading-ring w-full flex justify-center "></span>}> 
        <PricingOption pricePromise={pricePromise}></PricingOption>
      </Suspense>
      

      <Suspense fallback={<span className="loading loading-ring w-full flex justify-center "></span>}> 
        <MarksCart markPromise={markPromise}></MarksCart>
      </Suspense>

      <ResultCart></ResultCart>
      <ThreeDimScatterChart></ThreeDimScatterChart>
    </>
  );
}

export default App;
