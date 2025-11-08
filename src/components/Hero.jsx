const Hero = () => {
  return (
    <div className="w-full min-h-screen hero items-center justify-center flex ">
      <div className="herotext align-middle max-w-[50rem] text-center leading-6 ">
        <h1 className="text-5xl font-semibold" >Building a better world through better education</h1>
        <p className="mt-4 mb-4 max-w-[47rem]">
          Our cutting-edge curriculum is designed to empower students with the
          knowledge , skills, and experiences needed to excel n the dynamic
          field of education
        </p>
        <button className="  bg-[#fff] text-[#212121] py-4 px-6 text-[1rem] rounded-[2rem] border-spacing-0 outline-none inline-flex items-center justify-center gap-4 ">
          Explore more <img className="w-6 aspect-auto" src={"/assets/dark-arrow.png"} alt="" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
