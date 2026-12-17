import Image from "next/image"
import Link from "next/link"
 


const IklanImage = ({anime}) => {
    const iklanImg = "/img/iklan.gif"
    const iklanImg2 = "/img/iklan2.gif"
    
return(

 <div className="flex flex-col gap-2">
<a  target="_blank"  rel="noopener noreferrer" href="https://cutt.ly/tuturunimexwgc" className="w-full sm:h-64 md:h-1000 lg:h-60 block overflow-hidden rounded-lg relative group"> 
    <Image
            alt={`Iklan Anime tutturunime`}
            src={iklanImg2}
            loading="lazy"
            width={100}
            height={100}
            placeholder="blur"
            blurDataURL={`${iklanImg2 || iklanImg2}&w=16&q=1`}
            className="h-full w-full group-hover:brightness-50 rounded-md object-cover transition-all transition-all duration-300 w-full group-hover:scale-[1.2] rounded-lg"
          />
 </a>
<a  target="_blank"  rel="noopener noreferrer" href="https://100proe.com/?id=952268038" className="w-full sm:h-64 md:h-1000 lg:h-60 block overflow-hidden rounded-lg relative group"> 
    <Image
            alt={`Iklan Anime tutturunime`}
            src={iklanImg}
            loading="lazy"
            width={100}
            height={100}
            placeholder="blur"
            blurDataURL={`${iklanImg || iklanImg}&w=16&q=1`}
            className="h-full w-full group-hover:brightness-50 rounded-md object-cover transition-all transition-all duration-300 w-full group-hover:scale-[1.2] rounded-lg"
          />
 </a>
 </div>
)
}

export default IklanImage