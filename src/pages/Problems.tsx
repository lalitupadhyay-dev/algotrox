import problems from "../data/problems.ts";

function Problems() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-10">
        My Work & Problem Solving
      </h1>

      <div className="relative border-l-2 border-gray-200">
        {problems.map((problem, index) => {
          return (
            <div key={index} className="mb-10 ml-6 group">
              {/* Dot */}
              <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full ring-4 ring-white group-hover:scale-110 transition"></span>

              {/* Content */}
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 group-hover:bg-white group-hover:shadow-md transition duration-300">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  {problem.title}
                </h2>

                <button className="text-sm font-medium text-blue-600 hover:text-blue-800 relative">
                  View what I have done
                  <span className="block h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition origin-left"></span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Problems;