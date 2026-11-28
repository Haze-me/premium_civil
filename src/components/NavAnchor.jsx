import { scrollToSection } from '../hooks/scrollToSection';

/** A real link (so it works without JavaScript tricks) that also moves focus. */
export default function NavAnchor({ to, children, onNavigate, ...rest }) {
  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (onNavigate) onNavigate(to);
    else scrollToSection(to);
  };
  return (
    <a href={`#${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
