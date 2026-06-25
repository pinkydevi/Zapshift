
import img1 from '../../../assets/bookingIcon.png'
const HowItWorks = () => {
    return (
        <div className='py-16 max-w-5xl  mx-auto '>
            <div>
                <h1 className='text-4xl font-bold'>How it works</h1>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-5 '>
            <div className='bg-white rounded-2xl shadow-md p-8'>
                <img src={img1} alt="" />
                <h1 className='font-bold mt-2 mb-2 '>Booking Pick & Drop</h1>
                <p>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>

            <div className='bg-white rounded-2xl shadow-md p-8'>
                <img src={img1} alt="" />
                <h1 className='font-bold mt-2 mb-2 '>Booking Pick & Drop</h1>
                <p>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
              <div className='bg-white rounded-2xl shadow-md p-8'>
                <img src={img1} alt="" />
                <h1 className='font-bold mt-2 mb-2 '>Booking Pick & Drop</h1>
                <p>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
              <div className='bg-white rounded-2xl shadow-md p-8'>
                <img src={img1} alt="" />
                <h1 className='font-bold mt-2 mb-2 '>Booking Pick & Drop</h1>
                <p>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>

           
            </div>
            
            
        </div>
    );
};

export default HowItWorks;