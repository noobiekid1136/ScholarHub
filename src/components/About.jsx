const About = ({ setplay }) => {
  return (
    <div className="flex my-[7rem] mx-auto justify-between w-[90%] about ">
      <div className="about-left relative group ">
        <img src={"assets/about.png"} className="rounded-xl w-full " />
        <img
          onClick={() => {
            setplay(true);
          }}
          className=" cursor-pointer absolute top-[45%] left-[45%] w-16 opacity-0 group-hover:opacity-100 transition-all duration-500"
          src={"assets/play-icon.png"}
        />
      </div>
      <div className="about-right ml-12 py-5">
        <h3 className="text-[#212ea0] font-[600] mb-4 uppercase">
          ABOUT UNIVERSITY
        </h3>
        <h2 className="text-3xl font-bold tracking-wide mb-4">
          Nurturing Tomorrow's <br /> Leaders Today
        </h2>
        <p className="mb-4 text-sm font-[400] ">
          Embark on a transformative educational journey with our university's
          comprehensive education programs, Our cutting-edge curriculum is
          designed to empower students with the knowledge, skills and
          experiences needed to excel in the dynamic field of education.
        </p>
        <p className="mb-4 text-sm font-[400]">
          With a focus on innovation, hands-on learning, and personalized
          mentorship, our programs prepare aspiring educators to make a
          meaningful impact in classrooms, schools and communities.
        </p>
        <p className="mb-4 text-sm font-[400]">
          Whether you aspire to became a teacher, adminstrator,counselor, or
          educational leader, our diverse range of programs offers the perfect
          pathway to acheive your goals and unlock your full potential in
          shaping the future of education.
        </p>
      </div>
    </div>
  );
};

export default About;
