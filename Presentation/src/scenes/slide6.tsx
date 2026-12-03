import { Circle, Img, Line, makeScene2D, Txt } from '@motion-canvas/2d';
import { beginSlide, createRef, Direction, sequence, slideTransition } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
    view.fill("#ff5c5c");

    view.add(<Txt fill="white" topLeft={[-900, -500]} textAlign="left" offset={-1} fontSize={80}>Enhancements</Txt>);

    yield* slideTransition(Direction.Right, 1);
    yield* beginSlide("Slide 6.1");

    const enhancements = createRef<Txt>();
    view.add(<Txt ref={enhancements} fill="white" topLeft={[-800, -300]} textAlign="left" offset={-1} lineHeight={100}></Txt>);

    yield* enhancements().text("• More QOL features like managing users invited to list and list reordering", 1);
    yield* beginSlide("Slide 6.2");

    yield* enhancements().text(enhancements().text() + "\n• Connect with services other than Kroger", 1);
    yield* beginSlide("Slide 6.3");

    yield* enhancements().text(enhancements().text() + "\n• Monetization!", 1);
    yield* beginSlide("Slide 6.4");
});
