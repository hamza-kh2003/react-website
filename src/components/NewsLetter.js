function NewsLetter() {
  return (
    <div className="w-full py-16 text-white px-4 ">
      <div className="max-w-[1240px] mx-auto grid lg:grid-cols-3">
        <div className="lg:col-span-2 my-4 ">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold ">
            Want tips & tricks to optimize your flow?
          </h1>
          <p>Sign up to our newsletter and stay to date.</p>
        </div>
        <div className="my-4   ">
          <div className="flex flex-col sm:flex-row items-center justify-between w-full">
            <input
              className="p-3 flex w-full rounded-md text-black  "
              type="email"
              placeholder="Enter Email"
            />
            <button className="bg-[#00df9a] w-[200px] rounded-md text-black font-medium ml-4 my-6 px-6 py-3 ">
              Notify Me
            </button>
          </div>
          <p>
            We care about the protection of your data. Read our
            <span className="text-[#00df9a]"> privacy police.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default NewsLetter;
