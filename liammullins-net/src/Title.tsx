
import './Header.css';
import {motion} from 'motion/react';

const RANDOMTEXTCHOICES = [
"More is actually more.............",
"Contrast is everything.............",
"Words words, words...............",
"Game feel is an illusion...........",
"The end is never the end is ne"
];

const randomTextChoiceForSession = RANDOMTEXTCHOICES[Math.floor(Math.random() * RANDOMTEXTCHOICES.length)];

const DEFAULT_DOT_COLOR =  "#c7c7c7";
const DOT_COLORS = [
    DEFAULT_DOT_COLOR,
    "#7dd3d0",
    "#e48500",
    "#41d55e",
    "#1279df",
    "#fc9cd9",
];

let dotColorIndex = 0;

function cycleDotColor() {
    dotColorIndex = (dotColorIndex + 1) % DOT_COLORS.length;
    document.documentElement.style.setProperty('--dot-default-color', DOT_COLORS[dotColorIndex]);
}

export default function Title() {

    const randomTextChoice = randomTextChoiceForSession;

    const letterHoverAnimation = {
        color: 'var(--dot-default-color)',
        y: '-1vw',
        zIndex: 15,
        transition: { type: 'spring' as const, stiffness: 1000, damping: 50, mass: 2 }
    };
    const letterDefaultAnimation = {
        y: 0,
        transition: { type: 'spring' as const, stiffness: 1000, damping: 50, mass: 2 }
    }

    return (
        <motion.div
        initial={{x: '-10vw', opacity: 0}}
        animate={{x: 0, opacity: 1}}
        transition={{duration: 1, ease: [0,.99,0,.99]}}
        >
            <span className='nameText'>liammullins</span>

            <motion.span 
            onClick={cycleDotColor}
            whileHover={{scale: 2, rotateZ: -4, transition: {type: "spring", duration: 0.2}}}
            whileTap={{scale: 1.8, rotateZ: 0, transition: {type: "spring", duration: 0.2}}}
            className='dot'>
            </motion.span>
            

            {"net".split("").map((char, index) => (
                <motion.span
                    key={index}
                    whileHover={ letterHoverAnimation }
                    animate={letterDefaultAnimation}
                    className='net'
                >
                    {char}
                </motion.span>
            ))}
            

            <div className='randomText'>
            {randomTextChoice}
            </div>
        </motion.div>
    );
}