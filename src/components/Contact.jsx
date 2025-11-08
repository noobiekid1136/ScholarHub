import {useState} from "react";
const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "b71bd150-b895-4c34-9cea-61853eb5c3be");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Email Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
<div className="contact my-[5rem] mx-auto max-w-[90%] flex flex-col md:flex-row md:justify-between items-start gap-12">      <div className="contact-col ">
        <div className="flex items-center mb-4  gap-2">
          <h3 className="text-xl font-semibold ">Send us a message</h3>{" "}
          <img className="w-8" src={"/assets/msg-icon.png"} alt="" />
        </div>
        <p className="mb-3 text-sm font-[500] ">
          Feel free to reach out through contact form or find our contact
          information below. Your feeedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.
        </p>
        <div className="flex flex-col">
          <div className="flex gap-2 mb-4 items-center">
            <img className="w-6 h-5 " src={"/assets/mail-icon.png"} />
            <h5>Contact@dev243mail.com</h5>
          </div>
          <div className="flex gap-2 mb-4 items-center">
            <img className="w-6 " src={"/assets/phone-icon.png"} />
            <h5>+91 99-355-32242</h5>
          </div>
          <div className="flex gap-2 mb-4 items-center">
            <img className="w-5 h-7 " src={"/assets/location-icon.png"} />
            <h5>
              15, Old town, New Delhi <br />
              423456, India
            </h5>
          </div>
        </div>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" placeholder="Enter your Name" name="name" required />
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your mobile number"
            required
          />
          <label>Write your messages here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-[#212ea0] text-[#fff] py-3 px-6 text-[1rem] rounded-[2rem] border-spacing-0 outline-none inline-flex items-center justify-center gap-4 mb-10 mt-12"
          >
            Submit now
            <img className="w-6 aspect-auto " src={"/assets/white-arrow.png"} />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
