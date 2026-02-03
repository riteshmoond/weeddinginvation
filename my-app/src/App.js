import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Events from "./components/Events";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";
import ThankYou from "./components/ThankYou";
import EventsPage from "./components/EventPage";
import Haldi from "./components/Haldi";
import Sangeet from "./components/Sangeet";
import Wedding from "./components/Wedding";
import Reception from "./components/Reception";
import NextPage from "./components/NextPage";
import InvitationForm from "./components/InvitationForm";
import InvitationPreview from "./components/InvitationPreview";
import LoveStory from "./components/LoveStory";
import AkshatFamily from "./components/AkshatFamily";
import PoonamFamily from "./components/PoonamFamily";
import Image from "./components/Image";
import Photo from "./components/Photo";


const Home = () => (
  <>
    <Hero />
    <Story />
    <Events />
  </>
);

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rsvp" element={<RSVP />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/sangeet" element={<Sangeet />} />
        <Route path="/haldi" element={<Haldi />} />
        <Route path="/wedding" element={<Wedding />} />
        <Route path="/reception" element={<Reception />} />
        <Route path="/next" element={<NextPage />} />
        <Route path="/photos" element={<Photo />} />
        <Route path="/invitation" element={<InvitationForm />} />
        <Route path="/invitation-preview" element={<InvitationPreview />} />
        <Route path="/love-story" element={<LoveStory />} />
        <Route path="/akshat-family" element={<AkshatFamily />} />
        <Route path="/poonam-family" element={<PoonamFamily />} />
        <Route path="/" element = {<Image/>} />




      </Routes>
      <Footer />
    </>
  );
}
