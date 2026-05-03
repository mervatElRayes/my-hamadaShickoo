import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import MainContent from "../components/MainContent";

const Html = () => {
  return (
    <div>
      <Header />
        <MainContent  pageName="HTML PAGE"  designer="Ahmed Deyaa" />
    <Footer />
    </div>
  );
}

export default Html;
