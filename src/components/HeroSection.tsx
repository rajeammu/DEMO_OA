import reviewVideo from "../assets/OA_Ad.mp4";
import studentIcon from "../assets/studentCount.png";
import workshop from "../assets/workshops.svg";
import careerGuidance from "../assets/careerGuidance.svg";
import seminars from "../assets/seminars.png";
import { ICON } from "../assets";

export const HeroSection = () => {
  return (
    <section className="bg-gradient-to-t from-[#056f9c] to-[#189bd8] py-[50px] px-[20px] md:px-[126px] sm:px-[16px]">
      <div className="max-w-[1200px] mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-[40px]">
        {/* Left Content */}
        <div className="flex-1 text-white text-center lg:text-left">
          <h1 className="text-[24px] sm:text-[30px] md:text-[30px] lg:text-[36px]  font-bold leading-[1.375]">
            Transforming Careers <br /> with Future-Ready Skills
          </h1>
          <p className="mt-[16px] text-[13px] sm:text-[16px] xl2:text-[12px] max-w-[600px] mx-auto lg:mx-0 leading-[2]">
            Upgrade your career with industry-recognized online and offline
            courses in Puducherry. Learn from expert mentors, build real-world
            projects, and land your dream job in IT and software development.
          </p>

          {/* Highlights */}
          <div className="flex flex-col text-[14px] sm:text-[16px] xl2:text-[12px] mt-4 gap-2">
  {/* Row 1 */}
  <div className="flex justify-center lg:justify-start gap-[15px] text-center lg:text-left">
    <p className="flex items-center gap-[8px]">
      <img
        src={studentIcon}
        alt="learned students"
        height={20}
        width={20}
      />
      10000+ Students
    </p>
    <p className="flex items-center gap-[8px]">
      <img
        src={seminars}
        alt="Free seminars"
        height={20}
        width={20}
      />
      75+ Free seminars
    </p>
  </div>

  {/* Row 2 */}
  <div className="flex justify-center lg:justify-start gap-[15px] text-center lg:text-left">
    <p className="flex items-center gap-[8px]">
      <img
        src={workshop}
        alt="International Workshop"
        height={20}
        width={20}
      />
      6 International Workshop
    </p>
    <p className="flex items-center gap-[8px]">
      <img
        src={careerGuidance}
        alt="Career guidance"
        height={20}
        width={20}
      />
      Career guidance
    </p>
  </div>
</div>


          {/* CTA Button */}
          <button className="mt-[24px] bg-white text-[#00AEFF] px-[24px] py-[10px] rounded-[8px] font-bold hover:bg-[#F3F4F6] transition">
            Enroll Now
          </button>
        </div>

        {/* Right Content (Video Card) */}
      {/* Right Content (Video Card) */}
<div className="flex-1 flex flex-col items-center ">
  <video
    src={reviewVideo}
    className="rounded-4xl object-cover w-full max-w-[650px] h-[280px] sm:h-[320px]"
    autoPlay
    loop
    muted
    playsInline
    controls
  />

  {/* Highlights below video */}
  <div className="flex flex-wrap justify-center gap-4 mt-[-20px] mr-55">
  <div className="flex items-start gap-3 bg-white p-1 rounded-lg shadow-lg w-[150px]">
    <img src={ICON} alt="learned students" className="w-15 h-15 object-contain" />
    <span className="font-regular text-[#00AEFF] text-[16px]">10K+ Students</span>
  </div>
  <div className="flex items-start gap-3 bg-white p-1 rounded-lg shadow-lg w-[150px]">
    <img src={ICON} alt="Free seminars" className="w-15 h-15 object-contain" />
    <span className="font-regular text-[#00AEFF] text-[16px]">75+ Free seminars</span>
  </div>
</div>

</div>


      </div>
    </section>
  );
};
