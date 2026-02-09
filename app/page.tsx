"use client"
import { useState } from "react";
import HeroCarousel from "./components/TimelineVerticalCarousel";
import Button from "./components/ui/Button";
import Select from "./components/Select";

export default function Home() {
   const [role, setRole] = useState("");
  return (
    <>
    <section className="relative w-full h-auto bg-zinc-50 font-sans dark:bg-black">
      <HeroCarousel />
    </section>

    <section className="container mx-auto w-full h-auto p-4 lg:p-5 xl:p-10">
      <div className="w-full md:flex xl:flex items-center justify-between mb-5">
        <h1 className="text-3xl font-bold mb-5 lg:mb-0 xl:mb-0">Latest News and Events</h1>
        <div className="flex items-center justify-end gap-x-6">
          <button type="submit" className="rounded-full bg-gray-100 px-3 py-2 w-full font-semibold text-[#1F3262] border-[#a2a3a5] shadow-xs border hover:bg-gray-300  focus-visible:outline-indigo-600">View All News</button>
          <button type="submit" className="rounded-full bg-gray-100 px-3 py-2 w-full font-semibold text-[#1F3262] border-[#a2a3a5] shadow-xs border hover:bg-gray-300  focus-visible:outline-indigo-600">View All News</button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-[auto_1fr]">       
        {/* <div className="grid gap-4 grid-cols-1 md:grid-cols-1 xl:grid-cols-2 w-fit"> */}
        <div className="w-full">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-1 xl:grid-cols-2 mb-5">
            <div className=" rounded-2xl overflow-hidden mb-5">
              <img src="img/image-02.png" width={"auto"} height={"auto"} alt="Image" />
            </div>
            <div className="w-full">
              <h6 className="text-[#0067A1] font-semibold mb-3">Funding</h6>
              <h3 className="font-bold text-2xl text-[#1F3262] mb-3">Implementation Science Academy Co-Leads in $2.7M Implementation Trial</h3>
              <p className="text-md text-[#404040] mb-2">The leaders of Sydney Health Partners’ Implementation Science Academy have received a Medical Research Future Fund grant to test ways of reducing potentially unwarranted diagnostic testing in hospital Intensive Care Units (ICUs).</p>
              <small className="text-gray-400">01 May 2025</small>
            </div>
          </div>

          <div className="grid gap-4 grid-cols-1 md:grid-cols-1 xl:grid-cols-2">
            <div className="mb-5">
              <h6 className="text-[#0067A1] font-semibold mb-3">Funding</h6>
              <h3 className="font-bold text-2xl text-[#1F3262]">Research Translation Project Receives $4.8 million to Tackle Opioid Overuse in EDs</h3>
              <small className="text-gray-400">24 April 2025</small>
            </div>
            <div className="w-full">
              <h6 className="text-[#0067A1] font-semibold mb-3">Funding</h6>
              <h2 className="font-bold text-2xl text-[#1F3262]">Implementing Early Identification and Treatment of Nerve Damage in Cancer Patients</h2>
              <small className="text-gray-400">18 April 2025</small>
            </div>
          </div>
        </div>
        <div className=" bg-[#EBF7FB] w-full md:w-full xl:w-120 rounded-2xl p-6">
          <h3 className="font-bold text-2xl text-[#1C1C1C] mb-5">Training and Events</h3>
          <div className="md:flex xl:flex gap-5 border-b border-gray-300 mb-5 pb-5">
            <div className="rounded-2xl bg-[#1F3262] w-16 h-16 flex justify-center items-center" style={{minWidth: "62px"}}>
              <div className="w-auto text-center">
                <h1 className="mb-0 text-xl text-white">03</h1>
                <p className="text-white text-md">JUN</p>
              </div>
            </div>
            <div className="w-auto">
              <small className="text-gray-500">03 June 2025, 12:00-2:00 PM AEST</small>
              <h5 className="font-bold">Navigating Health Research Webinar: Overview of Ethics and Governance Processes in NSW</h5>
            </div>
          </div>

          <div className="md:flex xl:flex gap-5 border-b border-gray-300 mb-5 pb-5">
            <div className="rounded-2xl bg-[#1F3262] w-16 h-16 flex justify-center items-center" style={{minWidth: "62px"}}>
              <div className="w-auto text-center">
                <h1 className="mb-0 text-xl text-white">03</h1>
                <p className="text-white text-md">JUN</p>
              </div>
            </div>
            <div className="w-auto">
              <small className="text-gray-500">07 June 2025, 12:00-2:00 PM AEST</small>
              <h5 className="font-bold">Testing for Success - Celebrating Clinical Trials Excellence</h5>
            </div>
          </div>

          <div className="md:flex xl:flex gap-5 border-b border-gray-300 mb-5 pb-5">
            <div className="rounded-2xl bg-[#1F3262] w-16 h-16 flex justify-center items-center" style={{minWidth: "62px"}}>
              <div className="w-auto text-center">
                <h1 className="mb-0 text-xl text-white">03</h1>
                <p className="text-white text-md">JUN</p>
              </div>
            </div>
            <div className="w-auto">
              <small className="text-gray-500">13 June 2025, 12:00-2:00 PM AEST</small>
              <h5 className="font-bold">Musculoskeletal CAG Incubator Session</h5>
            </div>
          </div>

          <div className="md:flex xl:flex gap-5 border-b border-gray-300 mb-5 pb-5">
            <div className="rounded-2xl bg-[#1F3262] w-16 h-16 flex justify-center items-center" style={{minWidth: "62px"}}>
              <div className="w-auto text-center">
                <h1 className="mb-0 text-xl text-white">03</h1>
                <p className="text-white text-md">JUN</p>
              </div>
            </div>
            <div className="w-auto">
              <small className="text-gray-500">21 June 2025, 12:00-2:00 PM AEST</small>
              <h5 className="font-bold">Building Autism Capacity for Children’s Mental Health Services</h5>
            </div>
          </div>

        </div>
      </div> 
    </section>

    <section className="w-full relative overflow-hidden bg-[#F3F4F7] py-20">
      <img hidden className="absolute right-0 top-0" src="img/Group-1.svg" width={"1000"} height={"auto"} alt="Image" style={{marginTop: '-120px'}}  />
      <div className="container mx-auto relative z-50">
        <div className="w-full md:flex xl:flex items-center justify-between mb-5  p-4 lg:p-5 xl:p-10">
          <h1 className="text-3xl font-bold mb-5 lg:mb-0 xl:mb-0">Latest News and Events</h1>
          <div className="flex items-center justify-end gap-x-6">
            <button type="submit" className="rounded-full bg-gray-100 px-3 py-2 w-full font-semibold text-[#1F3262] border-[#a2a3a5] shadow-xs border hover:bg-gray-300  focus-visible:outline-indigo-600">View All Resources</button>
          </div>
        </div>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-1 xl:grid-cols-3 mb-5">
          <div className="w-full shadow-2xl p-4 lg:p-5 xl:p-10 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500 rounded-xl">
                <img src="img/icon/Report.png" className="w-5 h-5" alt="Report" />
              </div>
              <span><b>Article</b>• 5 minute read</span>
            </div>
            <h1 className="text-2xl font-bold mb-5 lg:mb-0 xl:mb-0">Guide to Ethics and Governance Processes in NSW</h1>
            <p className="text-md text-[#404040] mb-2">
              This guide is designed to provide new researchers and clinical trial staff an overview of the Ethics...
            </p>
            <div className="w-full mb-3">
              <small className="text-gray-400">01 May 2025</small>
            </div>
            <div className="w-auto">
              <Button size="md" fontWeight="font-bold" showChevron>View All Resources</Button>
            </div>
          </div>

          <div className="w-full shadow-2xl p-4 lg:p-5 xl:p-10 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500 rounded-xl">
                <img src="img/icon/Report.png" className="w-5 h-5" alt="Report" />
              </div>
              <span><b>Article</b> • 5 minute read</span>
            </div>
            <h1 className="text-2xl font-bold mb-5 lg:mb-0 xl:mb-0">Guide to Ethics and Governance Processes in NSW</h1>
            <p className="text-md text-[#404040] mb-2">
              This guide is designed to provide new researchers and clinical trial staff an overview of the Ethics...
            </p>
            <div className="w-full mb-3">
              <small className="text-gray-400">01 May 2025</small>
            </div>
            <div className="w-auto">
              <Button size="md" fontWeight="font-bold" showChevron>View All Resources</Button>
            </div>
          </div>

          <div className="w-full shadow-2xl p-4 lg:p-5 xl:p-10 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500 rounded-xl">
                <img src="img/icon/Report.png" className="w-5 h-5" alt="Report" />
              </div>
              <span><b>Article</b>• 5 minute read</span>
            </div>
            <h1 className="text-2xl font-bold mb-5 lg:mb-0 xl:mb-0">Guide to Ethics and Governance Processes in NSW</h1>
            <p className="text-md text-[#404040] mb-2">
              This guide is designed to provide new researchers and clinical trial staff an overview of the Ethics...
            </p>
            <div className="w-full mb-3">
              <small className="text-gray-400">01 May 2025</small>
            </div>
            <div className="w-auto">
              <Button size="md"fontWeight="font-bold" showChevron>View All Resources</Button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="w-full relative h-[400px] border bg-[#1F3262] z-50">
        <div className="lg:flex xl:flex gap-5">
          <div className="sm:w-full lg:w-[30%] xl:w-[30%]">
              <img className="" src="img/imagev1.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="sm:w-full xl:w-[70%] md:h-auto xl:h-[400px] flex items-center p-5">
            <div className="sm:w-full w-[70%] mx-auto ">
              <p className="mb-4 text-[#F89848]">Our impact</p>
              <h1 className="text-2xl font-bold mb-5 lg:mb-0 xl:mb-4 text-white">Guide to Ethics and Governance Processes in NSW</h1>
              <p className="mb-4 text-white">Elit urna facilisis feugiat pharetra pharetra morbi nisl leo consectetur. Orci imperdiet nibh tempus rhoncus aliquet faucibus lobortis egestas aliquam. Eu ultrices lectus egestas aliquet congue amet ac elit. Commodo et enim rhoncus sed quis nibh vitae</p>
              <p className="mb-4 text-white">interdum quis orci aliquam convallis purus. Nec scelerisque viverra nunc morbi neque lacus nunc scelerisque faucibus. Aliquam feugiat elit cursus aenean risus. Integer in at tortor magna. Quis purus scelerisque tristique nullam eu. </p>
              <div className="">
               <Button size="md" fontWeight="font-bold" showChevron>Read More About Our Impact</Button>
              </div>
            </div>
          </div>
        </div>
    </section>

    <section className="relative bg-white py-42 px-10 z-20">
      <div className="container mx-auto">
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-16 mb-5">
          <div className="text-center flex justify-center">
             <img className="" src="img/logo/Sydney.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
             <img className="" src="img/logo/Bitmap.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/Bitmap.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/Bitmap.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/Bitmap.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/hospital-logo.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/Anzac.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/Adri.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/centenary.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
          <div className="text-center flex justify-center">
            <img className="" src="img/logo/lifehouse.png" width={"auto"} height={"auto"} alt="Image"  />
          </div>
         </div>
         <div className="w-full">
          <div className="text-center">
            <Button size="md" fontWeight="font-bold" showChevron>View All Resources</Button>
          </div>
         </div>
         </div>
    </section>
    <section className="w-full relative h-[200px] pt-60 z-50">
      <div className="w-full conta relative bg-[#1F3262]">
        <img className="absolute -top-120 left-0 w-full" src="img/Footer_wave.png" width={"auto"} height={"auto"} alt="Image"  />
        <div className="container mx-auto">
          <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-16 mb-5 z-50">
            <div className="">
              <img className="mb-10" src="img/logo/SHP_STACKED_REV_RGB.png" width={"auto"} height={"auto"} alt="Image"  />
              <div className="w-full mb-10">
                <p className="text-white">Level 2 The Hub Charles Perkins Centre (D17) The University of Sydney NSW 2006</p>
              </div>

              <div className="w-full mb-4">
                <p className="mb-4 text-[#F89848]">Our impact</p>
                <div className="text-white">+61 2 8627 5452</div>
                <div className="text-white">shp.communications@sydney.edu.au </div>
              </div>
            </div>

            <div className="">
              <div className="w-full mb-10">
                <p className="text-white">Level 2 The Hub Charles Perkins Centre (D17) The University of Sydney NSW 2006</p>
              </div>

              <div className="w-full mb-4">
                <p className="mb-4 text-[#F89848]">ACCREDITATION</p>
                <a href="#" className="text-white">About Us</a>
                <a href="#" className="text-white">Our Impact</a>
                <a href="#" className="text-white">Programs</a>
                <a href="#" className="text-white">Training and Events</a>
                <a href="#" className="text-white">Knowledge Hub</a>
                <a href="#" className="text-white">News</a>
                <a href="#" className="text-white">Contact</a>
                <div className="text-white">+61 2 8627 5452</div>
                <div className="text-white">shp.communications@sydney.edu.au </div>
              </div>
                            <div className="w-full mb-4">
                <p className="mb-4 text-[#F89848]">Quick Links</p>
                <a href="#" className="text-white">About Us</a>
                 <a href="#" className="text-white">Our Impact</a>
                     <a href="#" className="text-white">Programs</a>
                         <a href="#" className="text-white">Training and Events</a>
                             <a href="#" className="text-white">Knowledge Hub</a>
                              <a href="#" className="text-white">News</a>
                               <a href="#" className="text-white">Contact</a>
                <div className="text-white">+61 2 8627 5452</div>
                <div className="text-white">shp.communications@sydney.edu.au </div>
              </div>
            </div>

            <div className="">
              <img className="mb-10" src="img/logo/SHP_STACKED_REV_RGB.png" width={"auto"} height={"auto"} alt="Image"  />
              <div className="w-full mb-10">
                <p className="text-white">Level 2 The Hub Charles Perkins Centre (D17) The University of Sydney NSW 2006</p>
              </div>

              <div className="w-full mb-4">
                <p className="mb-4 text-[#F89848]">Our impact</p>
                <div className="text-white">+61 2 8627 5452</div>
                <div className="text-white">shp.communications@sydney.edu.au </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
    </>
  );
}
