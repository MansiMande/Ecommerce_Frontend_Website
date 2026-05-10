import React from 'react'
import MainCarosel from '../../Components/HomeCarosel/MainCarosel'
import HomeSectionCarosel from '../../Components/HomeSectionCarosel/HomeSectionCarosel'
import { mens_kurta } from "../../Data/MensKurta";
import { ShoesAndSandles } from '../../Data/Shoe/ShoesAndSandles';
import { Gadgets } from '../../Data/Gadgets/Gadgets';
import { women } from "../../Data/Women";
import { Children } from "../../Data/Children";

const Homepage = () => {
    return (
        <div>
            <MainCarosel />
            <div className='space-y-10 py-20 flex flex-col justify-centre px-5 lg:px-10'>
                <HomeSectionCarosel data={women} sectionName={"Womens's Clothes"}/>
                <HomeSectionCarosel data={mens_kurta} sectionName={"Men's Clothes"}/>
                <HomeSectionCarosel data={Children} sectionName={"Children's Clothes"}/>
                <HomeSectionCarosel data={ShoesAndSandles} sectionName={"Shoe's"}/>
                <HomeSectionCarosel data={Gadgets} sectionName={"Gadget's"}/>
             
            </div>
        </div>
    )
}

export default Homepage
