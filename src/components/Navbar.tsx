import Header from './site/Header';

/** The same header as Home, for every page that has its own design. */
export default function Navbar() {
  return (
    <div className="nd site-bar">
      <Header />
    </div>
  );
}
