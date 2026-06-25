
import img1 from '../../../assets/service.png'
const Services = () => {
    return (
        <section className='bg-blue-950'>
            <div>
                <h1 className='font-bold text-white text-5xl items-center justify-center'>Our Services</h1>
                <p>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            <div>
                <div>
                    <img src={img1} alt="" />
                    <h1>Express & Standard Delivery</h1>
                    <p>We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.</p>
                </div>
            </div>
        </section>
    );
};

export default Services;