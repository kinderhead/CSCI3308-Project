import { Circle, Img, Line, makeScene2D, Txt } from '@motion-canvas/2d';
import { beginSlide, createRef, Direction, sequence, slideTransition } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
    view.fill("#ff5c5c");

    view.add(<Txt fill="white" topLeft={[-900, -500]} textAlign="left" offset={-1} fontSize={80}>Challenges</Txt>);

    yield* slideTransition(Direction.Right, 1);
    yield* beginSlide("Slide 5.1");

    const challenges = createRef<Txt>();
    view.add(<Txt ref={challenges} fill="white" topLeft={[-800, -300]} textAlign="left" offset={-1} lineHeight={100}></Txt>);

    yield* challenges().text("• Learning SvelteKit", 1);
    yield* beginSlide("Slide 5.2");

    yield* challenges().text(challenges().text() + "\n• Kroger API", 1);
    yield* beginSlide("Slide 5.3");

    yield* challenges().text(challenges().text() + "\n• Session management", 1);
    yield* beginSlide("Slide 5.4");

    yield* challenges().text(challenges().text() + "\n• CSS and HTML wrangling", 1);
    yield* beginSlide("Slide 5.5");
});
