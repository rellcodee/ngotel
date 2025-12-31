import HeaderSection from "@/components/header-section"
import Image from "next/image"
import {IoEyeOutline, IoLocateOutline} from "react-icons/io5"
import { Metadata } from "next"

export const metadata : Metadata = {
    title: "About",
    description: "Who We Are"
}

const AboutPage = () => {
    return (
        <div className="">
            <HeaderSection title="About Us" subTitle="Lorem Ipsum dolor sit amet"/>
            <div className="max-w-screen-xl mx-auto py-20 px-4">
                <div className="grid md:grid-cols-2 gap-8">
                    <Image src="/second.jpg" width={650} height={579} alt="about image"/>
                    <div className="">
                        <h1 className="text-5xl font-semibold text-gray-900 mb-4">
                            Who We Are
                        </h1>
                        <p className="text-gray-700 py-5">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Non necessitatibus alias id unde, adipisci tempore consequuntur fuga at magni nobis.
                        </p>
                        <ul className="list-item space-y-6 pt-8">
                            <li className="flex gap-5">
                                <div className="flex-none mt-1">
                                    <IoEyeOutline className="size-7"/>
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-lg font-semibold mb-1">Vision:</h4>
                                    <p className="text-gray-600">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa officiis, maxime aperiam repudiandae et quidem.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-5">
                                <div className="flex-none mt-1">
                                    <IoLocateOutline className="size-7"/>
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-lg font-semibold mb-1">Mission:</h4>
                                    <p className="text-gray-600">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ipsa, quidem odio molestias iste quibusdam doloribus accusamus sequi aut est.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutPage