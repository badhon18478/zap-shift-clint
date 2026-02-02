import React from 'react';
import Banner from '../Banner/Banner';
import Brands from '../Brands/Brands';
import Reviews from '../Reviews/Reviews';
import HowItWork from '../../../components/Logo/HowItWork';
import OurService from '../OurService';
import Feature from '../Feature';
import Cta from '../Cta';
import Faq from '../Faq';

const reviewsPromise = fetch('/reviews.json').then(res => res.json());

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <HowItWork></HowItWork>
      <OurService></OurService>
      <Feature></Feature>
      <Cta></Cta>
      {/* <div className="mt-6"><Brands></Brands></div> */}

      <Reviews reviewsPromise={reviewsPromise}></Reviews>
      <Faq></Faq>
    </div>
  );
};

export default Home;
