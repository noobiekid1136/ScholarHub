const Programs = () => {
  return (
      <div className="programs w-[90%] flex items-center justify-between my-[5rem] mx-auto">
          <div className="program">
              <img src={"assets/program-1.png"} />
              <div className="caption">
                  <img src={"/assets/program-icon-1.png"} alt="" />
                  <p>Graduation Degree</p>
              </div>
          </div>
          <div className="program">
              <img src={"assets/program-2.png"} />
                 <div className="caption">
                  <img src={"/assets/program-icon-2.png"} alt="" />
                  <p>Master Degree</p>
              </div>
          </div>
          <div className="program">
              <img src={"assets/program-3.png"} />
                 <div className="caption">
                  <img src={"/assets/program-icon-3.png"} alt="" />
                  <p>Post Graduation</p>
              </div>
          </div>
    </div>
  )
}

export default Programs