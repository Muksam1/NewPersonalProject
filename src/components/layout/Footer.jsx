export default function Footer() {
  return (
    <footer className="w-full bg-gray-100">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 text-gray-800 flex flex-wrap justify-between">
        <div className="p-5">
          <div className="text-xs uppercase text-gray-500 font-medium">Home</div>
          <a className="my-3 block" href="/#">Services</a>
          <a className="my-3 block" href="/#">Products</a>
          <a className="my-3 block" href="/#">About Us</a>
          <a className="my-3 block" href="/#">Pricing</a>
          <a className="my-3 block" href="/#">
            Partners <span className="text-teal-600 text-xs p-1">New</span>
          </a>
        </div>

        <div className="p-5">
          <div className="text-xs uppercase text-gray-500 font-medium">Resources</div>
          <a className="my-3 block" href="/#">Documentation</a>
          <a className="my-3 block" href="/#">Tutorials</a>
          <a className="my-3 block" href="/#">
            Support <span className="text-teal-600 text-xs p-1">New</span>
          </a>
        </div>

        <div className="p-5">
          <div className="text-xs uppercase text-gray-500 font-medium">Support</div>
          <a className="my-3 block" href="/#">Help Center</a>
          <a className="my-3 block" href="/#">Privacy Policy</a>
          <a className="my-3 block" href="/#">Conditions</a>
        </div>

        <div className="p-5">
          <div className="text-xs uppercase text-gray-500 font-medium">Contact us</div>
          <a className="my-3 block" href="/#">XXX XXXX, Floor 4 San Francisco, CA</a>
          <a className="my-3 block" href="/#">contact@company.com</a>
        </div>
      </div>
    </footer>
  );
}