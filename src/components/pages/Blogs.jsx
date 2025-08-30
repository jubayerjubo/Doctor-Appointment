import { useLoaderData } from "react-router";
import Blog from "./Blog";

const Blogs = () => {
  const blogs = useLoaderData();

  return (
    <div className="container mx-auto  lg:mt-10 rounded-xl p-4 lg:p-0">
      <div className="text-center space-y-2 py-8">
        <h2 className="text-4xl font-bold">Blogs</h2>
        <p className="opacity-60 font-semibold">
          Let's explore some basic concept that will make you a good developer.
        </p>
      </div>
      <div>
        {blogs.map((blog) => (
          <Blog key={blog.id} blog={blog}></Blog>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
