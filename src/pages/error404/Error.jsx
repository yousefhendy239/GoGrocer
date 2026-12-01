import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaArrowLeft,
  FaSearch,
  FaLeaf,
  FaShoppingBasket,
} from "react-icons/fa";
import { GiPlantSeed } from "react-icons/gi";
const Error = () => {
  const navigate = useNavigate();
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Illustration */}
        <div className="relative mx-auto flex w-full max-w-[430px] items-center justify-center">
          <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-section-bg">
            {/* Decorative Elements */}
            <span className="absolute left-16 top-16 h-4 w-4 rounded-full bg-brand-accent" />
            <span className="absolute right-20 top-24 h-3 w-3 rounded-full bg-brand-secondary" />
            <span className="absolute bottom-24 left-20 h-5 w-5 rounded-full bg-brand-primary/20" />

            <FaLeaf className="absolute left-12 top-28 rotate-[-35deg] text-4xl text-brand-secondary/50" />

            <FaLeaf className="absolute bottom-24 right-14 rotate-45 text-5xl text-brand-primary/40" />

            {/* 404 */}
            <div className="relative z-10 text-center">
              <h1 className="font-heading text-[130px] leading-none text-brand-primary sm:text-[170px]">
                404
              </h1>

              <div className="mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full bg-brand-accent shadow-xl shadow-brand-accent/20">
                <FaSearch className="text-3xl text-white" />
              </div>
            </div>

            {/* Bottom Shape */}
            <div className="absolute -bottom-10 h-1/3 w-full rounded-[50%] bg-brand-primary/5" />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-section-bg">
              <GiPlantSeed className="text-2xl text-brand-primary" />
            </div>

            <div>
              <p className="font-bold text-text-primary">Oops!</p>
              <p className="text-xs text-text-secondary">Lost in the garden</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-section-bg px-4 py-2 text-sm font-bold text-brand-primary">
            <FaLeaf />
            Page Not Found
          </span>

          <h2 className="mt-6 font-heading text-4xl leading-tight text-text-primary sm:text-5xl">
            Looks like this page
            <span className="block text-brand-accent">wandered off!</span>
          </h2>

          <p className="mx-auto mt-5 max-w-md text-base leading-8 text-text-secondary md:mx-0">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back to fresh picks and everyday essentials.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-secondary"
            >
              <FaHome />
              Back to Home
            </Link>

            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 font-bold text-text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-surface-muted"
            >
              <FaArrowLeft />
              Go Back
            </button>
          </div>

          {/* Footer Text */}
          <div className="mt-10 flex items-center justify-center gap-3 md:justify-start">
            <FaShoppingBasket className="text-xl text-brand-accent" />
            <p className="text-sm text-text-secondary">
              Fresh groceries, just a click away.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Error;
