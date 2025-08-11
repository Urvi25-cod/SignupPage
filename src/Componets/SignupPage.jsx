import image from "../Images/image.png";
import background from "../Images/background.jpg";

export default function SignupPage() {
  return (
    <div
      className="flex justify-center items-center bg-cover  bg-center  px-4"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="flex flex-col md:flex-row  h-[800px]  mt-2   mb-2  justify-center overflow-hidden rounded-[20px]">
        
        {/* Left Side sections */}
        <div className="w-full     md:w-[450px] rounded-t-[20px] md:rounded-l-[58px] md:rounded-tr-none flex flex-col justify-between bg-[#0F4C3A] text-[#F5EBDC] p-6 sm:p-10">
          <div className="">
            <img
              src={image}
              alt="Better Market"
              className="w-28 sm:w-36 h-auto  "
            />
          </div>
          {/* Text */}
          <div>
            <h2 className="text-[#F5E6C8] font-semibold leading-snug text-2xl sm:text-[38px]">
              Say hello to global food and beverage producers and suppliers, all in
              one place
            </h2>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white w-full md:w-[710px] rounded-b-[20px] md:rounded-r-[58px] md:rounded-bl-none flex flex-col p-6 sm:p-10">
          <h1 className="text-2xl sm:text-4xl font-medium">
            Let’s get started <br className="hidden sm:block" /> with a few simple steps
          </h1>

          {/* Form */}
          <form className="space-y-6 lg:mt-20 flex-1">
            {/* Email */}
            <div>
              <label className="block text-md font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full max-w-md border-b border-black outline-none pb-1 bg-transparent"
              />
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-md font-medium mb-1">Full Name</label>
              <input
                type="text"
                className="w-full max-w-md border-b border-black outline-none pb-1 bg-transparent"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-md font-medium mb-1">Password</label>
              <input
                type="password"
                className="w-full max-w-md border-b border-black outline-none pb-1 bg-transparent"
              />
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-[200px] sm:w-full  max-w-md bg-[#00C389] text-white py-3  sm:py-5 rounded-2xl text-lg font-semibold hover:bg-[#00a773] mt-8 transition"
            >
              Sign up
            </button>
           

          </form>

          {/* Footer Links */}
          <div className="mb-10 font-semibold">
            <p className="text-sm text-gray-400 mt-4">
              By signing up, you agree to our{" "}
              <a href="#" className="underline">
                Terms of Service
              </a>
              .
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Already have an account?{" "}
              <a href="#" className="text-green-500 font-bold underline">
                Log in
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
