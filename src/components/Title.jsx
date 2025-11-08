const Title = ({subtitle,title}) => {
  return (
      <div className="text-center text-[#212ea0] font-[600]  mt-16 ">
          <p className="uppercase text-[0.9rem]">{subtitle}</p>
          <h2 className="text-2xl font-bold text-[#000f38] mt-2">{title} </h2>
    </div>
  )
}

export default Title