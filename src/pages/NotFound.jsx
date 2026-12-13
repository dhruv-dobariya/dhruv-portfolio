
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container-page section-pad text-center">

      <h1 className="text-8xl font-black text-blue-600">
        404
      </h1>

      <h2 className="mt-5 text-3xl font-black">
        Page Not Found
      </h2>

      <p className="mt-3 text-slate-500">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link to="/" className="btn-primary mt-7">
        Back to Home
      </Link>

    </section>
  );
}

export default NotFound;
