
import Image from "next/image"
// import SearchResultCard from "./search-result-card"

const ModalIklan = ({isOpen,openSearchModal}) => {
    const iklanImg = "/img/iklan.gif"
    const iklanImg2 = "/img/iklan2.gif"
    return(
<div id="select-modal" tabindex="-1" aria-hidden="true" className={`fixed top-0 left-0 right-0 bottom-0 z-30 bg-black bg-opacity-75 transition duration-250 font-roboto ${isOpen ? '' : 'hidden'}`} onClick={openSearchModal}>
<div class="relative sm:p-4 p-2 w-full m-auto max-w-2xl max-h-full mt-28">
      
 <div class="relative bg-white rounded-lg shadow dark:bg-gray-900"  onClick={(e) => e.stopPropagation()}>
       
<header class="border-b rounded-t dark:border-gray-800">
    <div className="flex flex-col gap-2">
    <a  target="_blank"  rel="noopener noreferrer" href="https://100proe.com/?id=952268038" className="h-full w-full block overflow-hidden rounded-lg relative group"> 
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
 <a  target="_blank"  rel="noopener noreferrer" href="https://cutt.ly/tuturunimexwgc" className="h-full w-full block overflow-hidden rounded-lg relative group"> 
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
    </div>
</header>
        
     
</div>

        </div>

<button className="absolute text-slate-100 top-5 right-10 text-3xl"  onClick={openSearchModal}>
<i class="fa fa-times" aria-hidden="true"></i>
</button>
    </div> 
    )
}

export default ModalIklan