import { useRef } from "react";

const Testimonials = () => {
  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if (tx > -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };
  const slideBackward = () => {
    if (tx < 0) {
      tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  return (
    <div className="my-[5rem] mx-auto py-0 px-[5rem] relative testimonials">
      <img
        className="testimonials-btn"
        src={"assets/next-icon.png"}
        onClick={slideForward}
      />
      <img
        className=" left-0 right-auto testimonials-btn"
        onClick={slideBackward}
        src={"assets/back-icon.png"}
      />
      <div className="slider overflow-hidden">
        <ul
          className="flex w-[200%] overflow-x-hidden transition-[0.5s]"
          ref={slider}
        >
          <li>
            <div className="slide ">
              <div className="user-info flex items-center mb-6">
                <img
                  className="size-16 rounded-full border-[#212ea0] border-4"
                  src={"/assets/user-2.png"}
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-[#212ea0]">
                    William Jackson
                  </h3>
                  <span className="text-gray-600 ">Edusity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Edusity was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, ad commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
          <li>
            <div className="slide ">
              <div className="user-info flex items-center mb-6">
                <img
                  className="size-16 rounded-full border-[#212ea0] border-4"
                  src={"/assets/user-1.png"}
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-[#212ea0]">
                    Dakota Johnson
                  </h3>
                  <span className="text-gray-600 ">Edusity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Edusity was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, ad commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
          <li>
            <div className="slide ">
              <div className="user-info flex items-center mb-6">
                <img
                  className="size-16 rounded-full border-[#212ea0] border-4"
                  src={"/assets/user-3.png"}
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-[#212ea0]">
                    Ava Brown
                  </h3>
                  <span className="text-gray-600 ">Edusity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Edusity was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, ad commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
          <li>
            <div className="slide ">
              <div className="user-info flex items-center mb-6">
                <img
                  className="size-16 rounded-full border-[#212ea0] border-4"
                  src={"/assets/user-4.png"}
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-[#212ea0]">
                    David Miller
                  </h3>
                  <span className="text-gray-600 ">Edusity, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Edusity was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, ad commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
