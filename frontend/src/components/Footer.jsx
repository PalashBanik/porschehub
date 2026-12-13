import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden bg-primary text-primary-fg">
      <div className="blob -left-24 -top-24 h-72 w-72 bg-royal opacity-60 blur-2xl" />
      <div className="blob -bottom-32 right-0 h-96 w-96 bg-lime opacity-25 blur-3xl" style={{ animationDelay: '-6s' }} />
      <div className="relative z-10 px-[5vw] py-20">
        <p className="display t-xl max-w-5xl">Find the one you would drive home.</p>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 text-base font-semibold">
          <Link to="/models" className="hover:underline">Models</Link>
          <Link to="/configure" className="hover:underline">Configure</Link>
          <Link to="/compare" className="hover:underline">Compare</Link>
          <Link to="/history" className="hover:underline">History</Link>
          <Link to="/test-drive" className="hover:underline">Book a test drive</Link>
        </div>
        <p className="mt-16 max-w-3xl text-sm opacity-75">
          PorscheHub is an independent fan project. It is not affiliated with, endorsed by or sponsored by Porsche AG.
          Porsche and model names are trademarks of their owners. Specifications and prices shown are approximate demo
          values, not an offer.
        </p>
      </div>
    </footer>
  )
}
