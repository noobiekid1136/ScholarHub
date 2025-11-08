const Campus = () => {
  return (
    <div className="mx-auto text-center campus ">
<div className="grid grid-cols-2 md:grid-cols-4 gap-9 mt-16 w-[90%] mx-auto mb-10 campus-img">          <img className="w-full rounded-xl "  src={"assets/gallery-1.png"} />
          <img className="w-full rounded-xl" src={"assets/gallery-2.png"} />
          <img className="w-full rounded-xl" src={"assets/gallery-3.png"} />
          <img className="w-full rounded-xl" src={"assets/gallery-4.png"} />
      </div>
      <button className="  bg-[#212ea0] text-[#fff] py-3 px-6 text-[1rem] rounded-[2rem] border-spacing-0 outline-none inline-flex items-center justify-center gap-4 mb-10">
          See more here<img className="w-6 aspect-auto " src={"/assets/white-arrow.png"} alt="" />
        </button>
    </div>
  )
}

export default Campus