import { Circle, Img, makeScene2D } from '@motion-canvas/2d';
import { beginSlide, Direction, slideTransition } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
    view.fill("#ff5c5c");

    view.add(<Img x={-400} y={-400} src="https://cdn.simpleicons.org/github" />);
    view.add(<Img x={-400} y={-200} src="https://cdn.simpleicons.org/docker" />);
    view.add(<Img x={-400} y={0} src="https://cdn.simpleicons.org/postgresql" />);
    view.add(<Img x={-400} y={200} src="https://cdn.simpleicons.org/render" />);
    view.add(<Img x={-400} y={400} src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Kroger_logo_%281961-2019%29.svg/250px-Kroger_logo_%281961-2019%29.svg.png?utm_source=simple.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" />);

    view.add(<Img x={400} y={-400} src="https://cdn.simpleicons.org/nodedotjs" />);
    view.add(<Circle x={400} y={-200} fill="white" size={175}><Img src="https://cdn.simpleicons.org/svelte" /></Circle>);
    view.add(<Img x={400} y={0} src="https://cdn.simpleicons.org/mocha" />);
    view.add(<Img x={400} y={200} size={200} src="https://images-eds-ssl.xboxlive.com/image?url=4rt9.lXDC4H_93laV1_eHHFT949fUipzkiFOBH3fAiZZUCdYojwUyX2aTonS1aIwMrx6NUIsHfUHSLzjGJFxxj7kCzMIlSC20SNjaJf9GmESvWFqgy6FNrwzWSIu2lzePyWSz8zg09RAX43OFexidzEE3_7l3auaKk4w9ktJdqg-&format=source" />);
    view.add(<Img x={400} y={400} src="https://cdn.simpleicons.org/css" />);

    yield* slideTransition(Direction.Right, 1);

    yield* beginSlide("Slide 3.1");
});
