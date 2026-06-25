

import Banner from './Banner/Banner';
import Brands from './brands/Brands';
import HowItWorks from './how-it-works/HowItWorks';
import Reviews from './reviews/Reviews';
// import Services from './services/Services';

const reviewsPromise = fetch('/reviews.json').then(res => res.json());

const Home = () => {
    return (
        <div>
          <Banner></Banner>
          <HowItWorks></HowItWorks>
          {/* <Services></Services> */}
          <Brands></Brands>
          <Reviews reviewsPromise={reviewsPromise}></Reviews>
        </div>
    );
};

export default Home;