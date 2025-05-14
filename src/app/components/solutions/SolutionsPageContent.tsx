export default function SolutionsPageContent() {
  return (
    <section className="flex flex-col justify-center items-center text-center min-h-screen bg-gradient-to-t from-black to-gray-900">
      <div className="absolute top-0 left-0 w-full h-full">
        <img
          src="/path-to-your-image.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      <div className="z-10">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Smart Solutions. <span className="text-yellow-500">Real Results.</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl">
          From startups to enterprises, we design, develop, and deliver end-to-end tech solutions tailored to business goals.
        </p>
        <button className="mt-6 bg-yellow-500 text-black px-6 py-3 rounded-lg hover:bg-yellow-600">
          Talk to Us
        </button>
      </div>
    </section>
  );
}
