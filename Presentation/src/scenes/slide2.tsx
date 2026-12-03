import { Circle, Img, makeScene2D, Path, SVG, Txt } from '@motion-canvas/2d';
import { all, beginSlide, createRef, delay, Direction, easeOutCubic, slideTransition } from '@motion-canvas/core';

import demo from "../demo.png";

export default makeScene2D(function* (view) {
    view.fill("#ff5c5c");

    view.add(<Img src={demo} y={-100} radius={20}/>);
    view.add(<Txt fill="white" y={300} lineHeight={75} text={`• Collaborative shopping cart app
• Import and export from Kroger
• Update lists in real-time`}></Txt>);

    yield* slideTransition(Direction.Right, 1);

    yield* beginSlide("Slide 2.1");
});
