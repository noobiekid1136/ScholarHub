import { useRef } from "react"

const VideoPlayer = ({ play, setplay }) => {
    
    const player = useRef(null);

    const closeplayer = (e) => {
        if (e.target === player.current) {
            setplay(false);
        }
    }

  return (
      <div className={`video-player ${play ? '': 'hide'}`} ref={player} onClick={closeplayer}>
          <video src={"/assets/eduversityVid.mp4"} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlayer