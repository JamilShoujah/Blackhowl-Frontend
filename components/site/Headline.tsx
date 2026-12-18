import { Fragment } from 'react';

// A section headline whose lines rise out of a mask as it scrolls into view. Each word is its
// own mask so the text still wraps freely; Motion counts the lines at the moment of reveal.
// The words are hidden from screen readers and the whole sentence is given as the label, so it
// is read as one phrase. The look of the mask and the rise is in app/motion/base.css.
const Headline = ({ text, className = '' }: { text: string; className?: string }) => (
  <h2 aria-label={text} data-reveal="lines" className={`display ${className}`}>
    {text.split(' ').map((word, index) => (
      <Fragment key={index}>
        <span aria-hidden="true" className="word">
          <span>{word}</span>
        </span>{' '}
      </Fragment>
    ))}
  </h2>
);

export default Headline;
