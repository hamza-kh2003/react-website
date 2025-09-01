import {
  FaDribbbleSquare,
  FaFacebookSquare,
  FaGithubSquare,
  FaInstagramSquare,
  FaTwitterSquare,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className=" max-w-[1240px] mx-auto py-16 px-4 grid lg:grid-cols-3 gap-8 text-gray-300">
      <div>
        <h1 className="w-fill font-bold text-[#00df9a] text-3xl">REACT.</h1>
        <p className="py-4">
          kasdlj alskd aslkdn saldkn aslkdna asd as asd asdj aslkd salkd saldkm
          askd salkdn sal alskj sad\ askdj askdn sakdj sadha askhd sahd sakjd
          sadjh askjd
        </p>
        <div className="flex justify-between my-6 md:w-[75%] ">
          <FaFacebookSquare size={30} />
          <FaInstagramSquare size={30} />
          <FaTwitterSquare size={30} />
          <FaGithubSquare size={30} />
          <FaDribbbleSquare size={30} />
        </div>
      </div>
      <div className="flex justify-between text-white lg:col-span-2 mt-6">
        <div>
          <h6 className="font-medium text-gray-400">Solution</h6>
          <ul className>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
          </ul>
        </div>
        <div>
          <h6 className="font-medium text-gray-400">manar</h6>
          <ul className>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
          </ul>
        </div>
        <div>
          <h6 className="font-medium text-gray-400">yaseen</h6>
          <ul className>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
          </ul>
        </div>
        <div>
          <h6 className="font-medium text-gray-400">yaseen</h6>
          <ul className>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
            <li className="py-2 text-sm">hamza</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
