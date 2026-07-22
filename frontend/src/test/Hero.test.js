import React from "react";
import {render, screen} from "@testing-library/react"
import "@testing-library/jest-dom";
import Hero from "../landing-page/home/Hero";

describe("Hero Component",()=>{
    test("render hero image",()=>{
        render(<Hero/>);
        const heroImage = screen.getByAltText("Hero-img");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src","media/images/homeHero.png")
    });
});