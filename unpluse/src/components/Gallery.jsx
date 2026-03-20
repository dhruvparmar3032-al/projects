import React, { useEffect , useState} from "react";
import { Bookmark, Plus, ArrowDown } from "lucide-react";
import axios from "axios";




const Gallery = () => {
    const[img, setImg] = useState([]);


useEffect(() => {
    try {
    const fetchImages = async () => {
  // Fetch images from API and update state
    let response = await axios.get("https://picsum.photos/v2/list?page=2&limit=30",
    );
    console.log(response.data);
    setImg(response.data);
};
    fetchImages();
    } catch (error) {
        console.log(error);
    }
},[]);



  return (
    <>
      <section>
     
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 p-4">
               {/* Fetch image from Api  */}
               {img.map((data) => {
                return (
                          <div className="relative mb-4 break-inside-avoid shadow group" key={data.id}>
            {/* image  */}
            <img
              src={data.download_url}
              alt="image" className="w-full  object-cover"
            />

            {/* overlay div  */}
            <div className="absolute top-0 bg-black/50 inset-0 flex  justify-between flex-col p-2  opacity-0 group-hover:opacity-100 transition-all duration-300">
              {/* top icon  */}
              <div className="flex justify-end gap-2">
                <div className="bg-white p-2 rounded-md "><Bookmark /></div>
                <div className="bg-white p-2 rounded-md "><Plus /></div>
              </div>
              {/* bottom icon  */}
             <div className="flex  items-center justify-between">
                <h1 className="text-white">{data.author}</h1>
                 <div className="bg-white p-2 rounded-md "><ArrowDown /></div>
             </div>
            </div>
          </div>

                )
               })}
    
        </div>
      </section>
    </>
  );
};

export default Gallery;
