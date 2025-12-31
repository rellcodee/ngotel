import HeaderSection from "@/components/header-section";
import Main from "@/components/main";
import { Metadata } from "next";
import { Suspense } from "react";
import RoomSkeleton from "@/components/skeletons/room-skeleton";

export const metadata:Metadata ={
    title: "Rooms & Rates",
    description: "Choose Your Best Room Today"
}
const RoomPage = () => {
  return (
    <div>
        <HeaderSection title="Room & Rates" subTitle="Lorem Ipusuman" />
        <div className="mt-10 px-4">
            <Suspense fallback={<RoomSkeleton/>}>
                <Main/> 
            </Suspense>
           
        </div>
    </div>
  );
};

export default RoomPage;