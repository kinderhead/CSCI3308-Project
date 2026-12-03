import { Circle, Img, Line, makeScene2D, Txt } from '@motion-canvas/2d';
import { beginSlide, createRef, Direction, sequence, slideTransition } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
    view.fill("#ff5c5c");

    view.add(<Circle scale={2} fill="white" size={175}><Img src="https://cdn.simpleicons.org/svelte" /></Circle>);

    yield* slideTransition(Direction.Right, 1);

    const chrome = createRef<Img>();
    view.add(<Img ref={chrome} opacity={0} size={150} x={-700} src="https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Google_Chrome_icon_%28February_2022%29.svg/1280px-Google_Chrome_icon_%28February_2022%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail" />);
    
    const reactiveLine = createRef<Line>();
    const formLine = createRef<Line>();
    view.add(<Line ref={reactiveLine} stroke="white" lineWidth={2} radius={10} points={[[-700, -100], [-700, -150], [-150, -150]]} end={0} />);
    view.add(<Line ref={formLine} stroke="white" lineWidth={2} radius={10} points={[[-700, 100], [-700, 150], [-150, 150]]} end={0} />);

    const reactiveText = createRef<Txt>();
    const formText = createRef<Txt>();
    view.add(<Txt ref={reactiveText} x={-400} y={-175} fontSize={30} fill="white"></Txt>);
    view.add(<Txt ref={formText} x={-400} y={175} fontSize={30} fill="white"></Txt>);

    yield* beginSlide("Slide 4.1");

    yield* chrome().opacity(1, 1);

    yield* beginSlide("Slide 4.2");

    yield* sequence(.25,
        reactiveLine().end(1, 1),
        formLine().end(1, 1)
    );

    yield* sequence(.25,
        reactiveText().text("Reactive components", 1),
        formText().text("Form POST requests", 1)
    );

    yield* beginSlide("Slide 4.3");

    const postgres = createRef<Img>();
    const kroger = createRef<Img>();
    view.add(<Img ref={postgres} opacity={0} size={150} x={700} y={-300} src="https://cdn.simpleicons.org/postgresql" />);
    view.add(<Img ref={kroger} opacity={0} size={150} x={700} y={300} src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Kroger_logo_%281961-2019%29.svg/250px-Kroger_logo_%281961-2019%29.svg.png?utm_source=simple.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" />);

    yield* postgres().opacity(1, 1);
    
    yield* beginSlide("Slide 4.4");

    const dbLine = createRef<Line>();
    const dbText = createRef<Txt>();
    view.add(<Line ref={dbLine} stroke="white" lineWidth={2} radius={10} points={[[700, -200], [700, -150], [150, -150]]} start={1} />);
    view.add(<Txt ref={dbText} x={400} y={-175} fontSize={30} fill="white"></Txt>);

    yield* dbLine().start(0, 1);
    yield* dbText().text("Database connection", 1);

    yield* beginSlide("Slide 4.5");

    yield* kroger().opacity(1, 1);

    yield* beginSlide("Slide 4.6");

    const krogerLine = createRef<Line>();
    const krogerText = createRef<Txt>();
    view.add(<Line ref={krogerLine} stroke="white" lineWidth={2} radius={10} points={[[700, 200], [700, 150], [150, 150]]} start={1} />);
    view.add(<Txt ref={krogerText} x={400} y={175} fontSize={30} fill="white"></Txt>);

    yield* krogerLine().start(0, 1);
    yield* krogerText().text("Kroger API", 1);

    yield* beginSlide("Slide 4.7");
});
